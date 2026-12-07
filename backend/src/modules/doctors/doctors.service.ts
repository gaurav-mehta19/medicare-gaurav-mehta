import { AppointmentStatus, Role, type Prisma } from '@prisma/client';
import { prisma } from '../../config/prisma';
import { MAX_BOOKING_ADVANCE_DAYS, NEXT_SLOT_LOOKAHEAD_DAYS } from '../../constants';
import type { AuthUser } from '../../types/auth';
import { ApiError } from '../../utils/ApiError';
import { addDays, fromDbDate, fromDbTime, hospitalNow, toDbDate } from '../../utils/datetime';
import { contains, paginateArray, toPageMeta, toSkipTake } from '../../utils/pagination';
import { hashPassword } from '../../utils/tokens';
import { cancelUpcomingAppointments } from '../appointments/appointments.shared';
import { revokeAllSessions } from '../auth/auth.service';
import type { CreateDoctorInput, DoctorListQuery, UpdateDoctorInput } from './doctors.schema';
import { parseTimings, slotsForDate, weeklyOffDays, type Timings } from './schedule';

const doctorInclude = {
  user: { select: { id: true, name: true, email: true, phone: true, isActive: true, createdAt: true } },
  specializationRef: { select: { department: true } },
} satisfies Prisma.DoctorInclude;

type DoctorRecord = Prisma.DoctorGetPayload<{ include: typeof doctorInclude }>;
type NextSlot = { date: string; time: string } | null;
type Clock = { date: string; time: string };
type BookedSlots = Map<string, Set<string>>;

const bookedKey = (doctorId: number, date: string) => `${doctorId}|${date}`;

export const toDoctorDto = (doctor: DoctorRecord, nextAvailableSlot?: NextSlot) => {
  const timings = parseTimings(doctor.timings);
  return {
    id: doctor.id,
    userId: doctor.user.id,
    name: doctor.user.name,
    email: doctor.user.email,
    phone: doctor.user.phone,
    specialization: doctor.specialization,
    department: doctor.specializationRef.department,
    qualifications: doctor.qualifications,
    experienceYears: doctor.experienceYears,
    consultationFee: Number(doctor.consultationFee),
    rating: Number(doctor.rating),
    ratingCount: doctor.ratingCount,
    bio: doctor.bio,
    timings,
    weeklyOff: weeklyOffDays(timings),
    isAvailable: doctor.isAvailable,
    isActive: doctor.isAvailable && doctor.user.isActive,
    joinedAt: doctor.user.createdAt,
    nextAvailableSlot: nextAvailableSlot ?? null,
  };
};

const loadBookedSlots = async (doctorIds: number[], from: string, to: string): Promise<BookedSlots> => {
  const booked: BookedSlots = new Map();
  if (doctorIds.length === 0) return booked;

  const appointments = await prisma.appointment.findMany({
    where: {
      doctorId: { in: doctorIds },
      appointmentDate: { gte: toDbDate(from), lte: toDbDate(to) },
      status: { not: AppointmentStatus.CANCELLED },
    },
    select: { doctorId: true, appointmentDate: true, slotTime: true },
  });

  for (const appointment of appointments) {
    const key = bookedKey(appointment.doctorId, fromDbDate(appointment.appointmentDate));
    const times = booked.get(key) ?? new Set<string>();
    times.add(fromDbTime(appointment.slotTime));
    booked.set(key, times);
  }
  return booked;
};

const describeSlots = (timings: Timings, date: string, bookedTimes: Set<string> | undefined, now: Clock) =>
  slotsForDate(timings, date).map((time) => {
    const isPast = date < now.date || (date === now.date && time <= now.time);
    const status = bookedTimes?.has(time) ? ('BOOKED' as const) : isPast ? ('PAST' as const) : ('AVAILABLE' as const);
    return { time, status };
  });

const firstOpenSlot = (doctor: DoctorRecord, booked: BookedSlots, now: Clock, days: number): NextSlot => {
  const timings = parseTimings(doctor.timings);
  for (let offset = 0; offset <= days; offset += 1) {
    const date = addDays(now.date, offset);
    const open = describeSlots(timings, date, booked.get(bookedKey(doctor.id, date)), now).find(
      (slot) => slot.status === 'AVAILABLE',
    );
    if (open) return { date, time: open.time };
  }
  return null;
};

const withNextSlots = async (doctors: DoctorRecord[]) => {
  const now = hospitalNow();
  const bookable = doctors.filter((doctor) => doctor.isAvailable && doctor.user.isActive);
  const booked = await loadBookedSlots(
    bookable.map((doctor) => doctor.id),
    now.date,
    addDays(now.date, NEXT_SLOT_LOOKAHEAD_DAYS),
  );
  return doctors.map((doctor) =>
    toDoctorDto(doctor, bookable.includes(doctor) ? firstOpenSlot(doctor, booked, now, NEXT_SLOT_LOOKAHEAD_DAYS) : null),
  );
};

const sortOrders: Record<DoctorListQuery['sort'], Prisma.DoctorOrderByWithRelationInput[]> = {
  rating: [{ rating: 'desc' }, { ratingCount: 'desc' }, { id: 'asc' }],
  fee_asc: [{ consultationFee: 'asc' }, { id: 'asc' }],
  fee_desc: [{ consultationFee: 'desc' }, { id: 'asc' }],
  experience: [{ experienceYears: 'desc' }, { id: 'asc' }],
  name: [{ user: { name: 'asc' } }, { id: 'asc' }],
};

const buildWhere = (query: DoctorListQuery, viewer: AuthUser): Prisma.DoctorWhereInput => {
  const filters: Prisma.DoctorWhereInput[] = [];
  const isAdmin = viewer.role === Role.ADMIN;

  if (!isAdmin || query.status === 'active') filters.push({ isAvailable: true, user: { isActive: true } });
  if (isAdmin && query.status === 'inactive') filters.push({ OR: [{ isAvailable: false }, { user: { isActive: false } }] });

  if (query.search) {
    const term = contains(query.search);
    filters.push({
      OR: [
        { user: { name: term } },
        { specialization: term },
        { specializationRef: { department: term } },
        { specializationRef: { symptoms: term } },
      ],
    });
  }
  if (query.specialization) filters.push({ specialization: { equals: query.specialization, mode: 'insensitive' } });
  if (query.minExperience !== undefined) filters.push({ experienceYears: { gte: query.minExperience } });
  if (query.minRating !== undefined) filters.push({ rating: { gte: query.minRating } });
  if (query.minFee !== undefined) filters.push({ consultationFee: { gte: query.minFee } });
  if (query.maxFee !== undefined) filters.push({ consultationFee: { lte: query.maxFee } });

  return { AND: filters };
};

export const listDoctors = async (query: DoctorListQuery, viewer: AuthUser) => {
  const where = buildWhere(query, viewer);
  const orderBy = sortOrders[query.sort];

  if (query.availability) {
    const now = hospitalNow();
    const targetDate = query.availability === 'today' ? now.date : addDays(now.date, 1);
    const candidates = await prisma.doctor.findMany({
      where: { AND: [where, { isAvailable: true, user: { isActive: true } }] },
      include: doctorInclude,
      orderBy,
    });
    const booked = await loadBookedSlots(candidates.map((doctor) => doctor.id), targetDate, targetDate);
    const free = candidates.filter((doctor) =>
      describeSlots(parseTimings(doctor.timings), targetDate, booked.get(bookedKey(doctor.id, targetDate)), now).some(
        (slot) => slot.status === 'AVAILABLE',
      ),
    );
    const page = paginateArray(free, query);
    return { items: await withNextSlots(page.items), meta: page.meta };
  }

  const [total, doctors] = await Promise.all([
    prisma.doctor.count({ where }),
    prisma.doctor.findMany({ where, include: doctorInclude, orderBy, ...toSkipTake(query) }),
  ]);
  return { items: await withNextSlots(doctors), meta: toPageMeta(total, query) };
};

const findDoctor = async (id: number, viewer: AuthUser) => {
  const doctor = await prisma.doctor.findUnique({ where: { id }, include: doctorInclude });
  const hidden = doctor && viewer.role !== Role.ADMIN && !(doctor.isAvailable && doctor.user.isActive);
  if (!doctor || hidden) throw ApiError.notFound('Doctor');
  return doctor;
};

export const getDoctor = async (id: number, viewer: AuthUser) => {
  const [dto] = await withNextSlots([await findDoctor(id, viewer)]);
  return dto;
};

export const getDoctorSlots = async (id: number, date: string, viewer: AuthUser) => {
  const doctor = await findDoctor(id, viewer);
  const now = hospitalNow();
  const timings = parseTimings(doctor.timings);
  const booked = await loadBookedSlots([id], date, date);
  const outOfRange = date < now.date || date > addDays(now.date, MAX_BOOKING_ADVANCE_DAYS);
  const slots = outOfRange ? [] : describeSlots(timings, date, booked.get(bookedKey(id, date)), now);

  return {
    doctorId: id,
    date,
    slotMinutes: timings.slotMinutes,
    isWorkingDay: slotsForDate(timings, date).length > 0,
    availableCount: slots.filter((slot) => slot.status === 'AVAILABLE').length,
    slots,
  };
};

export const getMonthAvailability = async (id: number, month: string, viewer: AuthUser) => {
  const doctor = await findDoctor(id, viewer);
  const now = hospitalNow();
  const timings = parseTimings(doctor.timings);
  const [year, monthIndex] = month.split('-').map(Number) as [number, number];
  const daysInMonth = new Date(Date.UTC(year, monthIndex, 0)).getUTCDate();
  const first = `${month}-01`;
  const last = `${month}-${String(daysInMonth).padStart(2, '0')}`;
  const lastBookable = addDays(now.date, MAX_BOOKING_ADVANCE_DAYS);
  const booked = await loadBookedSlots([id], first, last);

  const days = Array.from({ length: daysInMonth }, (_, index) => {
    const date = addDays(first, index);
    if (date < now.date) return { date, status: 'PAST' as const, available: 0 };
    if (date > lastBookable) return { date, status: 'UNAVAILABLE' as const, available: 0 };
    const slots = describeSlots(timings, date, booked.get(bookedKey(id, date)), now);
    if (slots.length === 0) return { date, status: 'OFF' as const, available: 0 };
    const available = slots.filter((slot) => slot.status === 'AVAILABLE').length;
    return { date, status: available > 0 ? ('AVAILABLE' as const) : ('FULL' as const), available };
  });

  return { doctorId: id, month, today: now.date, lastBookableDate: lastBookable, days };
};

const assertSpecializationExists = async (name: string) => {
  const specialization = await prisma.specialization.findUnique({ where: { name }, select: { id: true } });
  if (!specialization) {
    throw ApiError.validation([{ field: 'specialization', message: 'Choose a specialization from the list' }]);
  }
};

export const createDoctor = async (input: CreateDoctorInput) => {
  const existing = await prisma.user.findUnique({ where: { email: input.email }, select: { id: true } });
  if (existing) throw ApiError.conflict('An account with this email already exists', 'EMAIL_TAKEN');
  await assertSpecializationExists(input.specialization);

  const { name, email, password, phone, specialization, ...profile } = input;
  const doctor = await prisma.doctor.create({
    data: {
      ...profile,
      specializationRef: { connect: { name: specialization } },
      user: { create: { name, email, phone, role: Role.DOCTOR, passwordHash: await hashPassword(password) } },
    },
    include: doctorInclude,
  });
  return toDoctorDto(doctor);
};

export const updateDoctor = async (id: number, input: UpdateDoctorInput) => {
  const existing = await prisma.doctor.findUnique({ where: { id }, select: { userId: true } });
  if (!existing) throw ApiError.notFound('Doctor');
  if (input.specialization) await assertSpecializationExists(input.specialization);

  const { name, phone, specialization, ...profile } = input;
  const doctor = await prisma.doctor.update({
    where: { id },
    data: {
      ...profile,
      specializationRef: specialization ? { connect: { name: specialization } } : undefined,
      user: { update: { name, phone } },
    },
    include: doctorInclude,
  });
  return toDoctorDto(doctor);
};

export const setDoctorStatus = async (id: number, isActive: boolean) => {
  const existing = await prisma.doctor.findUnique({ where: { id }, select: { userId: true, user: { select: { name: true } } } });
  if (!existing) throw ApiError.notFound('Doctor');

  return prisma.$transaction(async (tx) => {
    const doctor = await tx.doctor.update({
      where: { id },
      data: { isAvailable: isActive, user: { update: { isActive } } },
      include: doctorInclude,
    });

    const cancelledAppointments = isActive
      ? 0
      : await cancelUpcomingAppointments(
          tx,
          { doctorId: id },
          `${existing.user.name} is no longer available. Please book another doctor.`,
        );
    if (!isActive) await revokeAllSessions(tx, existing.userId);

    return { doctor: toDoctorDto(doctor), cancelledAppointments };
  });
};
