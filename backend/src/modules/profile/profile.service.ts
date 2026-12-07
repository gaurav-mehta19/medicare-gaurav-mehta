import { Role } from '@prisma/client';
import { z } from 'zod';
import { prisma } from '../../config/prisma';
import type { AuthUser } from '../../types/auth';
import { ApiError } from '../../utils/ApiError';
import { nameSchema, passwordSchema, phoneSchema } from '../../utils/schemas';
import { hashPassword, verifyPassword } from '../../utils/tokens';
import { revokeAllSessions } from '../auth/auth.service';
import { doctorProfileSchema } from '../doctors/doctors.schema';
import { parseTimings, weeklyOffDays } from '../doctors/schedule';
import { patientProfileShape } from '../patients/patients.schema';

const accountShape = { name: nameSchema, phone: phoneSchema };

const profileSchemas = {
  [Role.PATIENT]: z.object({ ...accountShape, ...patientProfileShape }).partial(),
  [Role.DOCTOR]: z.object({ ...accountShape, ...doctorProfileSchema.shape }).partial(),
  [Role.PHARMACIST]: z.object(accountShape).partial(),
  [Role.ADMIN]: z.object(accountShape).partial(),
};

export const changePasswordSchema = z
  .object({
    currentPassword: z.string({ error: 'Current password is required' }).min(1, 'Current password is required'),
    newPassword: passwordSchema,
  })
  .refine((value) => value.currentPassword !== value.newPassword, {
    message: 'New password must be different from the current password',
    path: ['newPassword'],
  });

export const getProfile = async (user: AuthUser) => {
  const record = await prisma.user.findUniqueOrThrow({
    where: { id: user.id },
    select: {
      id: true,
      name: true,
      email: true,
      phone: true,
      role: true,
      createdAt: true,
      patient: true,
      doctor: { include: { specializationRef: { select: { department: true } } } },
    },
  });
  const timings = record.doctor ? parseTimings(record.doctor.timings) : null;

  return {
    id: record.id,
    name: record.name,
    email: record.email,
    phone: record.phone,
    role: record.role,
    joinedAt: record.createdAt,
    patient: record.patient && {
      id: record.patient.id,
      age: record.patient.age,
      gender: record.patient.gender,
      bloodGroup: record.patient.bloodGroup,
      address: record.patient.address,
      allergies: record.patient.allergies,
      emergencyContact: record.patient.emergencyContact,
    },
    doctor: record.doctor &&
      timings && {
        id: record.doctor.id,
        specialization: record.doctor.specialization,
        department: record.doctor.specializationRef.department,
        qualifications: record.doctor.qualifications,
        experienceYears: record.doctor.experienceYears,
        consultationFee: Number(record.doctor.consultationFee),
        rating: Number(record.doctor.rating),
        ratingCount: record.doctor.ratingCount,
        bio: record.doctor.bio,
        timings,
        weeklyOff: weeklyOffDays(timings),
        isAvailable: record.doctor.isAvailable,
      },
  };
};

const parseFor = <R extends Role>(role: R, body: unknown) => {
  const result = profileSchemas[role].safeParse(body ?? {});
  if (!result.success) {
    throw ApiError.validation(
      result.error.issues.map((issue) => ({ field: issue.path.join('.') || 'request', message: issue.message })),
    );
  }
  return result.data as z.infer<(typeof profileSchemas)[R]>;
};

export const updateProfile = async (user: AuthUser, body: unknown) => {
  if (user.role === Role.PATIENT) {
    const { name, phone, ...patient } = parseFor(Role.PATIENT, body);
    await prisma.user.update({ where: { id: user.id }, data: { name, phone, patient: { update: patient } } });
  } else if (user.role === Role.DOCTOR) {
    const { name, phone, ...doctor } = parseFor(Role.DOCTOR, body);
    if (doctor.specialization) {
      const known = await prisma.specialization.findUnique({ where: { name: doctor.specialization }, select: { id: true } });
      if (!known) throw ApiError.validation([{ field: 'specialization', message: 'Choose a specialization from the list' }]);
    }
    await prisma.user.update({ where: { id: user.id }, data: { name, phone, doctor: { update: doctor } } });
  } else {
    await prisma.user.update({ where: { id: user.id }, data: parseFor(user.role, body) });
  }
  return getProfile(user);
};

export const changePassword = async (user: AuthUser, input: z.infer<typeof changePasswordSchema>) => {
  const record = await prisma.user.findUniqueOrThrow({ where: { id: user.id }, select: { passwordHash: true } });
  if (!(await verifyPassword(input.currentPassword, record.passwordHash))) {
    throw ApiError.validation([{ field: 'currentPassword', message: 'Current password is incorrect' }]);
  }

  const passwordHash = await hashPassword(input.newPassword);
  await prisma.$transaction(async (tx) => {
    await tx.user.update({ where: { id: user.id }, data: { passwordHash } });
    await revokeAllSessions(tx, user.id);
  });
};
