import { Role, type Prisma } from '@prisma/client';
import { prisma, type Db } from '../../config/prisma';
import { ApiError } from '../../utils/ApiError';
import {
  generateRefreshToken,
  hashPassword,
  hashToken,
  refreshTokenExpiry,
  signAccessToken,
  verifyPassword,
} from '../../utils/tokens';
import type { LoginInput, RegisterInput } from './auth.schema';

const sessionUserSelect = {
  id: true,
  name: true,
  email: true,
  phone: true,
  role: true,
  doctor: { select: { id: true } },
  patient: { select: { id: true } },
} satisfies Prisma.UserSelect;

type SessionUserRecord = Prisma.UserGetPayload<{ select: typeof sessionUserSelect }>;

const toSessionUser = (user: SessionUserRecord) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  phone: user.phone,
  role: user.role,
  doctorId: user.doctor?.id ?? null,
  patientId: user.patient?.id ?? null,
});

const issueSession = async (db: Db, user: SessionUserRecord) => {
  const refreshToken = generateRefreshToken();
  const refreshExpiresAt = refreshTokenExpiry();
  await db.refreshToken.create({
    data: { userId: user.id, tokenHash: hashToken(refreshToken), expiresAt: refreshExpiresAt },
  });
  return {
    accessToken: signAccessToken({ id: user.id, email: user.email, role: user.role }),
    refreshToken,
    refreshExpiresAt,
    user: toSessionUser(user),
  };
};

export const register = async (input: RegisterInput) => {
  const existing = await prisma.user.findUnique({ where: { email: input.email }, select: { id: true } });
  if (existing) throw ApiError.conflict('An account with this email already exists', 'EMAIL_TAKEN');

  const passwordHash = await hashPassword(input.password);
  return prisma.$transaction(async (tx) => {
    const user = await tx.user.create({
      data: {
        name: input.name,
        email: input.email,
        phone: input.phone,
        passwordHash,
        role: Role.PATIENT,
        patient: { create: {} },
      },
      select: sessionUserSelect,
    });
    return issueSession(tx, user);
  });
};

export const login = async (input: LoginInput) => {
  const user = await prisma.user.findUnique({
    where: { email: input.email },
    select: { ...sessionUserSelect, passwordHash: true, isActive: true },
  });

  const passwordMatches = user ? await verifyPassword(input.password, user.passwordHash) : false;
  if (!user || !passwordMatches) throw ApiError.unauthorized('Invalid email or password', 'INVALID_CREDENTIALS');
  if (!user.isActive) {
    throw ApiError.forbidden('Your account has been deactivated. Please contact the hospital admin.');
  }

  return issueSession(prisma, user);
};

export const refresh = async (refreshToken: string | undefined) => {
  if (!refreshToken) throw ApiError.unauthorized('Session expired, please sign in again', 'REFRESH_MISSING');

  const record = await prisma.refreshToken.findUnique({
    where: { tokenHash: hashToken(refreshToken) },
    include: { user: { select: { ...sessionUserSelect, isActive: true } } },
  });

  const usable = record && !record.revokedAt && record.expiresAt > new Date() && record.user.isActive;
  if (!usable) throw ApiError.unauthorized('Session expired, please sign in again', 'REFRESH_INVALID');

  return prisma.$transaction(async (tx) => {
    const { count } = await tx.refreshToken.updateMany({
      where: { id: record.id, revokedAt: null },
      data: { revokedAt: new Date() },
    });
    if (count === 0) throw ApiError.unauthorized('Session expired, please sign in again', 'REFRESH_INVALID');
    return issueSession(tx, record.user);
  });
};

export const logout = async (refreshToken: string | undefined) => {
  if (!refreshToken) return;
  await prisma.refreshToken.updateMany({
    where: { tokenHash: hashToken(refreshToken), revokedAt: null },
    data: { revokedAt: new Date() },
  });
};

export const revokeAllSessions = (db: Db, userId: number) =>
  db.refreshToken.updateMany({ where: { userId, revokedAt: null }, data: { revokedAt: new Date() } });
