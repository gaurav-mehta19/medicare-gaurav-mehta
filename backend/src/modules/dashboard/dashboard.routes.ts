import { Role } from '@prisma/client';
import { Router } from 'express';
import { handle } from '../../http/handle';
import { authenticate, authorize } from '../../middleware/auth';
import * as service from './dashboard.service';

export const dashboardRoutes = Router();

dashboardRoutes.use(authenticate);

dashboardRoutes.get(
  '/admin',
  authorize(Role.ADMIN),
  handle({}, async ({ user }) => ({ data: await service.getAdminDashboard(user) })),
);

dashboardRoutes.get(
  '/patient',
  authorize(Role.PATIENT),
  handle({}, async ({ user }) => ({ data: await service.getPatientDashboard(user) })),
);

dashboardRoutes.get(
  '/doctor',
  authorize(Role.DOCTOR),
  handle({}, async ({ user }) => ({ data: await service.getDoctorDashboard(user) })),
);

dashboardRoutes.get(
  '/pharmacy',
  authorize(Role.PHARMACIST, Role.ADMIN),
  handle({}, async ({ user }) => ({ data: await service.getPharmacyDashboard(user) })),
);
