import { AppointmentStatus, NotificationType, Prisma, Role } from '@prisma/client';
import { prisma } from '../../config/prisma';
import { MAX_BOOKING_ADVANCE_DAYS } from '../../constants';
import { requireDoctorId, requirePatientId } from '../../middleware/auth';
import type { AuthUser } from '../../types/auth';
import { ApiError } from '../../utils/ApiError';
import { appointmentCode } from '../../utils/codes';
import {
  addDays,
  formatDisplayDate,
  formatDisplayTime,
  fromDbDate,
  fromDbTime,
  hospitalNow,
  hospitalToday,
  toDbDate,
  toDbTime,
} from '../../utils/datetime';
import { contains, toPageMeta, toSkipTake } from '../../utils/pagination';
import { parseTimings, slotsForDate } from '../doctors/schedule';
import { notify } from '../notifications/notifications.service';
import type { AppointmentListQuery, BookAppointmentInput, RescheduleInput } from './appointments.schema';

const appointmentInclude = {
  patient: {
    select: {
      id: true,
      age: true,
      gender: true,
      bloodGroup: true,
      allergies: true,
      userId: true,
      user: { select: { name: true, phone: true, email: true } },
    },
  },
  doctor: {
    select: { id: true, specialization: true, qualifications: true, userId: true, user: { select: { name: true } } },
  },
  prescription: { select: { id: true } },
  review: { select: { id: true, rating: true, comment: true } },
} satisfies Prisma.AppointmentInclude;

type AppointmentRecord = Prisma.AppointmentGetPayload<{ include: typeof appointmentInclude }>;

export const toAppointmentDto = (appointment: AppointmentRecord) => ({
  id: appointment.id,
  code: appointmentCode(appointment.id),
  date: fromDbDate(appointment.appointmentDate),
  time: fromDbTime(appointment.slotTime),
  reason: appointment.reason,
  status: appointment.status,
  consultationFee: Number(appointment.consultationFee),
  cancelReason: appointment.cancelReason,
  createdAt: appointment.createdAt,
  patient: {
    id: appointment.patient.id,
    name: appointment.patient.user.name,
    phone: appointment.patient.user.phone,
    email: appointment.patient.user.email,
    age: appointment.patient.age,
    gender: appointment.patient.gender,
    bloodGroup: appointment.patient.bloodGroup,
    allergies: appointment.patient.allergies,
  },
  doctor: {
    id: appointment.doctor.id,
    name: appointment.doctor.user.name,
    specialization: appointment.doctor.specialization,
    qualifications: appointment.doctor.qualifications,
  },
  prescriptionId: appointment.prescription?.id ?? null,
  review: appointment.review,
});

const scopeFor = (user: AuthUser): Prisma.AppointmentWhereInput => {
  if (user.role === Role.PATIENT) return { patientId: requirePatientId(user) };
  if (user.role === Role.DOCTOR) return { doctorId: requireDoctorId(user) };
  if (user.role === Role.ADMIN) return {};
  throw ApiError.forbidden();
};

const upcomingFilter = (): Prisma.AppointmentWhereInput => ({
  status: AppointmentStatus.CONFIRMED,
  appointmentDate: { gte: toDbDate(hospitalToday()) },
});

export const listAppointments = async (query: AppointmentListQuery, user: AuthUser) => {
  const filters: Prisma.AppointmentWhereInput[] = [scopeFor(user)];

  if (query.scope === 'upcoming') filters.push(upcomingFilter());
  if (query.scope === 'past') filters.push({ NOT: upcomingFilter() });
  if (query.status) filters.push({ status: query.status });
  if (query.date) filters.push({ appointmentDate: toDbDate(query.date) });
  if (query.from) filters.push({ appointmentDate: { gte: toDbDate(query.from) } });
  if (query.to) filters.push({ appointmentDate: { lte: toDbDate(query.to) } });
  if (query.doctorId) filters.push({ doctorId: query.doctorId });
  if (query.patientId) filters.push({ patientId: query.patientId });
  if (query.search) {
    const term = contains(query.search);
    filters.push({
      OR: [{ reason: term }, { patient: { user: { name: term } } }, { doctor: { user: { name: term } } }],
    });
  }

  const where = { AND: filters };
  const direction = query.scope === 'upcoming' ? 'asc' : 'desc';
  const [total, appointments] = await Promise.all([
    prisma.appointment.count({ where }),
    prisma.appointment.findMany({
      where,
      include: appointmentInclude,
      orderBy: [{ appointmentDate: direction }, { slotTime: direction }],
      ...toSkipTake(query),
    }),
  ]);

  return { items: appointments.map(toAppointmentDto), meta: toPageMeta(total, query) };
};

const loadAccessible = async (id: number, user: AuthUser) => {
  const appointment = await prisma.appointment.findUnique({ where: { id }, include: appointmentInclude });
  if (!appointment) throw ApiError.notFound('Appointment');

  const ownedByPatient = user.role === Role.PATIENT && appointment.patientId === user.patientId;
  const ownedByDoctor = user.role === Role.DOCTOR && appointment.doctorId === user.doctorId;
  if (user.role !== Role.ADMIN && !ownedByPatient && !ownedByDoctor) {
    throw ApiError.forbidden('You do not have access to this appointment');
  }
  return appointment;
};

export const getAppointment = async (id: number, user: AuthUser) => toAppointmentDto(await loadAccessible(id, user));

export const getQueue = async (user: AuthUser, date = hospitalToday()) => {
  const appointments = await prisma.appointment.findMany({
    where: { doctorId: requireDoctorId(user), appointmentDate: toDbDate(date), status: { not: AppointmentStatus.CANCELLED } },
    include: appointmentInclude,
    orderBy: { slotTime: 'asc' },
  });
  const countOf = (status: AppointmentStatus) => appointments.filter((appointment) => appointment.status === status).length;

  return {
    date,
    summary: {
      total: appointments.length,
      pending: countOf(AppointmentStatus.CONFIRMED),
      completed: countOf(AppointmentStatus.COMPLETED),
      noShow: countOf(AppointmentStatus.NO_SHOW),
    },
    items: appointments.map(toAppointmentDto),
  };
};

const invalidSlot = (detail: string) => ApiError.badRequest(`Invalid date/slot: ${detail}`, 'INVALID_SLOT');

const loadBookableDoctor = async (doctorId: number) => {
  const doctor = await prisma.doctor.findUnique({
    where: { id: doctorId },
    select: {
      id: true,
      userId: true,
      timings: true,
      consultationFee: true,
      isAvailable: true,
      user: { select: { name: true, isActive: true } },
    },
  });
  if (!doctor) throw ApiError.notFound('Doctor');
  if (!doctor.isAvailable || !doctor.user.isActive) {
    throw ApiError.badRequest('This doctor is not accepting appointments right now', 'DOCTOR_UNAVAILABLE');
  }
  return doctor;
};

const assertSlotBookable = (timings: unknown, date: string, time: string) => {
  const now = hospitalNow();
  if (date < now.date) throw invalidSlot('appointments cannot be booked in the past');
  if (date > addDays(now.date, MAX_BOOKING_ADVANCE_DAYS)) {
    throw invalidSlot(`appointments can be booked up to ${MAX_BOOKING_ADVANCE_DAYS} days in advance`);
  }

  const slots = slotsForDate(parseTimings(timings), date);
  if (slots.length === 0) throw invalidSlot('the doctor is not available on this day');
  if (!slots.includes(time)) throw invalidSlot("the selected time is outside the doctor's consulting hours");
  if (date === now.date && time <= now.time) throw invalidSlot('this time slot has already passed');
};

const SLOT_TAKEN = 'Slot already booked, please pick another';
const PATIENT_BUSY = 'You already have another appointment at this time';

const assertNoConflict = async (slot: { doctorId: number; patientId: number; date: string; time: string }, excludeId?: number) => {
  const sameSlot = {
    appointmentDate: toDbDate(slot.date),
    slotTime: toDbTime(slot.time),
    status: { not: AppointmentStatus.CANCELLED },
    ...(excludeId ? { id: { not: excludeId } } : {}),
  };
  const [doctorBusy, patientBusy] = await Promise.all([
    prisma.appointment.findFirst({ where: { ...sameSlot, doctorId: slot.doctorId }, select: { id: true } }),
    prisma.appointment.findFirst({ where: { ...sameSlot, patientId: slot.patientId }, select: { id: true } }),
  ]);
  if (doctorBusy) throw ApiError.conflict(SLOT_TAKEN, 'SLOT_TAKEN');
  if (patientBusy) throw ApiError.conflict(PATIENT_BUSY, 'PATIENT_BUSY');
};

const translateSlotRace = (error: unknown) => {
  if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
    const onPatientIndex = JSON.stringify(error.meta ?? {}).includes('patient');
    return onPatientIndex ? ApiError.conflict(PATIENT_BUSY, 'PATIENT_BUSY') : ApiError.conflict(SLOT_TAKEN, 'SLOT_TAKEN');
  }
  return error;
};

const resolvePatient = async (user: AuthUser, requestedPatientId?: number) => {
  const patientId = user.role === Role.PATIENT ? requirePatientId(user) : requestedPatientId;
  if (!patientId) throw ApiError.validation([{ field: 'patientId', message: 'Select a patient for this appointment' }]);

  const patient = await prisma.patient.findUnique({
    where: { id: patientId },
    select: { id: true, userId: true, user: { select: { name: true, isActive: true } } },
  });
  if (!patient) throw ApiError.notFound('Patient');
  if (!patient.user.isActive) throw ApiError.badRequest('This patient account is deactivated', 'PATIENT_INACTIVE');
  return patient;
};

const describeSlot = (date: string, time: string) => `${formatDisplayDate(date)} at ${formatDisplayTime(time)}`;

export const bookAppointment = async (input: BookAppointmentInput, user: AuthUser) => {
  const [doctor, patient] = await Promise.all([loadBookableDoctor(input.doctorId), resolvePatient(user, input.patientId)]);
  assertSlotBookable(doctor.timings, input.date, input.time);
  await assertNoConflict({ doctorId: doctor.id, patientId: patient.id, date: input.date, time: input.time });

  try {
    const appointment = await prisma.$transaction(async (tx) => {
      const created = await tx.appointment.create({
        data: {
          doctorId: doctor.id,
          patientId: patient.id,
          appointmentDate: toDbDate(input.date),
          slotTime: toDbTime(input.time),
          reason: input.reason,
          consultationFee: doctor.consultationFee,
        },
        include: appointmentInclude,
      });
      const when = describeSlot(input.date, input.time);
      await notify(tx, [
        {
          userId: patient.userId,
          type: NotificationType.APPOINTMENT,
          title: 'Appointment confirmed',
          message: `Your appointment with ${doctor.user.name} is confirmed for ${when}.`,
          link: '/appointments',
        },
        {
          userId: doctor.userId,
          type: NotificationType.APPOINTMENT,
          title: 'New appointment',
          message: `${patient.user.name} booked ${when}.`,
          link: '/appointments',
        },
      ]);
      return created;
    });
    return toAppointmentDto(appointment);
  } catch (error) {
    throw translateSlotRace(error);
  }
};

const assertMutable = (appointment: AppointmentRecord, action: 'cancelled' | 'rescheduled' | 'updated') => {
  if (appointment.status === AppointmentStatus.CONFIRMED) return;
  const label = appointment.status === AppointmentStatus.NO_SHOW ? 'no-show' : appointment.status.toLowerCase();
  throw ApiError.badRequest(`A ${label} appointment cannot be ${action}`, 'APPOINTMENT_LOCKED');
};

export const cancelAppointment = async (id: number, reason: string | undefined, user: AuthUser) => {
  const appointment = await loadAccessible(id, user);
  assertMutable(appointment, 'cancelled');

  const cancelled = await prisma.$transaction(async (tx) => {
    const { count } = await tx.appointment.updateMany({
      where: { id, status: AppointmentStatus.CONFIRMED },
      data: { status: AppointmentStatus.CANCELLED, cancelReason: reason || `Cancelled by ${user.role.toLowerCase()}` },
    });
    if (count === 0) throw ApiError.conflict('This appointment was just updated, please refresh', 'STALE_APPOINTMENT');

    const when = describeSlot(fromDbDate(appointment.appointmentDate), fromDbTime(appointment.slotTime));
    await notify(tx, [
      {
        userId: appointment.doctor.userId,
        type: NotificationType.APPOINTMENT,
        title: 'Appointment cancelled',
        message: `${appointment.patient.user.name}'s appointment on ${when} was cancelled.`,
        link: '/appointments',
      },
      {
        userId: appointment.patient.userId,
        type: NotificationType.APPOINTMENT,
        title: 'Appointment cancelled',
        message: `Your appointment with ${appointment.doctor.user.name} on ${when} was cancelled.`,
        link: '/appointments',
      },
    ]);
    return tx.appointment.findUniqueOrThrow({ where: { id }, include: appointmentInclude });
  });

  return toAppointmentDto(cancelled);
};

export const rescheduleAppointment = async (id: number, input: RescheduleInput, user: AuthUser) => {
  const appointment = await loadAccessible(id, user);
  assertMutable(appointment, 'rescheduled');

  const unchanged =
    fromDbDate(appointment.appointmentDate) === input.date && fromDbTime(appointment.slotTime) === input.time;
  if (unchanged) throw ApiError.badRequest('Pick a different date or time to reschedule', 'SAME_SLOT');

  const doctor = await loadBookableDoctor(appointment.doctorId);
  assertSlotBookable(doctor.timings, input.date, input.time);
  await assertNoConflict(
    { doctorId: appointment.doctorId, patientId: appointment.patientId, date: input.date, time: input.time },
    id,
  );

  try {
    const updated = await prisma.$transaction(async (tx) => {
      const { count } = await tx.appointment.updateMany({
        where: { id, status: AppointmentStatus.CONFIRMED },
        data: { appointmentDate: toDbDate(input.date), slotTime: toDbTime(input.time) },
      });
      if (count === 0) throw ApiError.conflict('This appointment was just updated, please refresh', 'STALE_APPOINTMENT');

      const when = describeSlot(input.date, input.time);
      await notify(tx, [
        {
          userId: appointment.patient.userId,
          type: NotificationType.APPOINTMENT,
          title: 'Appointment rescheduled',
          message: `Your appointment with ${appointment.doctor.user.name} is now on ${when}.`,
          link: '/appointments',
        },
        {
          userId: appointment.doctor.userId,
          type: NotificationType.APPOINTMENT,
          title: 'Appointment rescheduled',
          message: `${appointment.patient.user.name} moved to ${when}.`,
          link: '/appointments',
        },
      ]);
      return tx.appointment.findUniqueOrThrow({ where: { id }, include: appointmentInclude });
    });
    return toAppointmentDto(updated);
  } catch (error) {
    throw translateSlotRace(error);
  }
};

export const updateVisitStatus = async (
  id: number,
  status: typeof AppointmentStatus.COMPLETED | typeof AppointmentStatus.NO_SHOW,
  user: AuthUser,
) => {
  const appointment = await loadAccessible(id, user);
  assertMutable(appointment, 'updated');
  if (fromDbDate(appointment.appointmentDate) > hospitalToday()) {
    throw ApiError.badRequest('A future appointment cannot be marked as completed or no-show', 'FUTURE_APPOINTMENT');
  }

  const updated = await prisma.$transaction(async (tx) => {
    const { count } = await tx.appointment.updateMany({ where: { id, status: AppointmentStatus.CONFIRMED }, data: { status } });
    if (count === 0) throw ApiError.conflict('This appointment was just updated, please refresh', 'STALE_APPOINTMENT');

    await notify(tx, {
      userId: appointment.patient.userId,
      type: NotificationType.APPOINTMENT,
      title: status === AppointmentStatus.COMPLETED ? 'Visit completed' : 'Marked as no-show',
      message:
        status === AppointmentStatus.COMPLETED
          ? `Your visit with ${appointment.doctor.user.name} is complete. Your prescription will appear here once written.`
          : `You missed your appointment with ${appointment.doctor.user.name}.`,
      link: '/appointments',
    });
    return tx.appointment.findUniqueOrThrow({ where: { id }, include: appointmentInclude });
  });

  return toAppointmentDto(updated);
};
