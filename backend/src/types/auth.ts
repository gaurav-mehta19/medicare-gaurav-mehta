import type { Role } from '@prisma/client';

export type AuthUser = {
  id: number;
  name: string;
  email: string;
  role: Role;
  doctorId: number | null;
  patientId: number | null;
};

export type AccessTokenPayload = {
  id: number;
  email: string;
  role: Role;
};
