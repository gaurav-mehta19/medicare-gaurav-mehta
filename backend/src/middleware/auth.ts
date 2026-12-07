import type { Role } from '@prisma/client';
import type { RequestHandler } from 'express';
import { prisma } from '../config/prisma';
import type { AuthUser } from '../types/auth';
import { ApiError } from '../utils/ApiError';
import { verifyAccessToken } from '../utils/tokens';

export const authenticate: RequestHandler = async (req, _res, next) => {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) throw ApiError.unauthorized();

  const payload = verifyAccessToken(header.slice(7).trim());
  const user = await prisma.user.findUnique({
    where: { id: payload.id },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      isActive: true,
      doctor: { select: { id: true } },
      patient: { select: { id: true } },
    },
  });

  if (!user) throw ApiError.unauthorized('Account no longer exists', 'ACCOUNT_NOT_FOUND');
  if (!user.isActive) throw ApiError.unauthorized('Your account has been deactivated', 'ACCOUNT_DEACTIVATED');

  req.user = {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    doctorId: user.doctor?.id ?? null,
    patientId: user.patient?.id ?? null,
  };
  next();
};

export const authorize =
  (...roles: Role[]): RequestHandler =>
  (req, _res, next) => {
    if (!req.user) throw ApiError.unauthorized();
    if (!roles.includes(req.user.role)) throw ApiError.forbidden();
    next();
  };

export const requirePatientId = (user: AuthUser) => {
  if (user.patientId === null) throw ApiError.forbidden('A patient profile is required for this action');
  return user.patientId;
};

export const requireDoctorId = (user: AuthUser) => {
  if (user.doctorId === null) throw ApiError.forbidden('A doctor profile is required for this action');
  return user.doctorId;
};
