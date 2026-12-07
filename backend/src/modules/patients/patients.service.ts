import { Role, type Prisma } from '@prisma/client';
import { prisma } from '../../config/prisma';
import { ApiError } from '../../utils/ApiError';
import { contains, toPageMeta, toSkipTake } from '../../utils/pagination';
import { hashPassword } from '../../utils/tokens';
import { cancelUpcomingAppointments } from '../appointments/appointments.shared';
import { revokeAllSessions } from '../auth/auth.service';
import type { CreatePatientInput, PatientListQuery, UpdatePatientInput } from './patients.schema';

const patientInclude = {
  user: { select: { id: true, name: true, email: true, phone: true, isActive: true, createdAt: true } },
  _count: { select: { appointments: true, prescriptions: true, orders: true, labBookings: true } },
} satisfies Prisma.PatientInclude;

type PatientRecord = Prisma.PatientGetPayload<{ include: typeof patientInclude }>;

export const toPatientDto = (patient: PatientRecord) => ({
  id: patient.id,
  userId: patient.user.id,
  name: patient.user.name,
  email: patient.user.email,
  phone: patient.user.phone,
  isActive: patient.user.isActive,
  joinedAt: patient.user.createdAt,
  age: patient.age,
  gender: patient.gender,
  bloodGroup: patient.bloodGroup,
  address: patient.address,
  allergies: patient.allergies,
  emergencyContact: patient.emergencyContact,
  stats: {
    appointments: patient._count.appointments,
    prescriptions: patient._count.prescriptions,
    orders: patient._count.orders,
    labBookings: patient._count.labBookings,
  },
});

export const listPatients = async (query: PatientListQuery) => {
  const filters: Prisma.PatientWhereInput[] = [];
  if (query.status !== 'all') filters.push({ user: { isActive: query.status === 'active' } });
  if (query.search) {
    const term = contains(query.search);
    filters.push({ OR: [{ user: { name: term } }, { user: { email: term } }, { user: { phone: term } }] });
  }

  const where = { AND: filters };
  const [total, patients] = await Promise.all([
    prisma.patient.count({ where }),
    prisma.patient.findMany({ where, include: patientInclude, orderBy: { user: { createdAt: 'desc' } }, ...toSkipTake(query) }),
  ]);
  return { items: patients.map(toPatientDto), meta: toPageMeta(total, query) };
};

export const getPatient = async (id: number) => {
  const patient = await prisma.patient.findUnique({ where: { id }, include: patientInclude });
  if (!patient) throw ApiError.notFound('Patient');
  return toPatientDto(patient);
};

export const createPatient = async (input: CreatePatientInput) => {
  const existing = await prisma.user.findUnique({ where: { email: input.email }, select: { id: true } });
  if (existing) throw ApiError.conflict('An account with this email already exists', 'EMAIL_TAKEN');

  const { name, email, password, phone, ...profile } = input;
  const patient = await prisma.patient.create({
    data: {
      ...profile,
      user: { create: { name, email, phone, role: Role.PATIENT, passwordHash: await hashPassword(password) } },
    },
    include: patientInclude,
  });
  return toPatientDto(patient);
};

export const updatePatient = async (id: number, input: UpdatePatientInput) => {
  const existing = await prisma.patient.findUnique({ where: { id }, select: { id: true } });
  if (!existing) throw ApiError.notFound('Patient');

  const { name, phone, ...profile } = input;
  const patient = await prisma.patient.update({
    where: { id },
    data: { ...profile, user: { update: { name, phone } } },
    include: patientInclude,
  });
  return toPatientDto(patient);
};

export const setPatientStatus = async (id: number, isActive: boolean) => {
  const existing = await prisma.patient.findUnique({ where: { id }, select: { userId: true } });
  if (!existing) throw ApiError.notFound('Patient');

  return prisma.$transaction(async (tx) => {
    await tx.user.update({ where: { id: existing.userId }, data: { isActive } });
    const cancelledAppointments = isActive
      ? 0
      : await cancelUpcomingAppointments(tx, { patientId: id }, 'The patient account was deactivated by the hospital.');
    if (!isActive) await revokeAllSessions(tx, existing.userId);

    const patient = await tx.patient.findUniqueOrThrow({ where: { id }, include: patientInclude });
    return { patient: toPatientDto(patient), cancelledAppointments };
  });
};
