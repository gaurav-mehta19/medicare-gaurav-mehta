import { Role } from '@prisma/client';
import { Router } from 'express';
import { handle } from '../../http/handle';
import { authenticate, authorize } from '../../middleware/auth';
import { idParamSchema } from '../../utils/schemas';
import { statusSchema } from '../doctors/doctors.schema';
import { createPatientSchema, patientListQuerySchema, updatePatientSchema } from './patients.schema';
import * as service from './patients.service';

export const patientRoutes = Router();

patientRoutes.use(authenticate, authorize(Role.ADMIN));

patientRoutes.get(
  '/',
  handle({ query: patientListQuerySchema }, async ({ query }) => {
    const { items, meta } = await service.listPatients(query);
    return { data: items, meta };
  }),
);

patientRoutes.post(
  '/',
  handle({ body: createPatientSchema }, async ({ body }) => ({
    status: 201,
    message: 'Patient added successfully',
    data: await service.createPatient(body),
  })),
);

patientRoutes.get(
  '/:id',
  handle({ params: idParamSchema }, async ({ params }) => ({ data: await service.getPatient(params.id) })),
);

patientRoutes.patch(
  '/:id',
  handle({ params: idParamSchema, body: updatePatientSchema }, async ({ params, body }) => ({
    message: 'Patient updated successfully',
    data: await service.updatePatient(params.id, body),
  })),
);

patientRoutes.patch(
  '/:id/status',
  handle({ params: idParamSchema, body: statusSchema }, async ({ params, body }) => {
    const result = await service.setPatientStatus(params.id, body.isActive);
    const suffix = result.cancelledAppointments > 0 ? ` and ${result.cancelledAppointments} upcoming appointment(s) cancelled` : '';
    return { message: `Patient ${body.isActive ? 'activated' : 'deactivated'}${suffix}`, data: result };
  }),
);
