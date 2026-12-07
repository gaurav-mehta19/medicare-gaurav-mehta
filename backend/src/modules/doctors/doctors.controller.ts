import { handle } from '../../http/handle';
import { idParamSchema } from '../../utils/schemas';
import {
  createDoctorSchema,
  doctorListQuerySchema,
  monthQuerySchema,
  slotsQuerySchema,
  statusSchema,
  updateDoctorSchema,
} from './doctors.schema';
import * as service from './doctors.service';

export const list = handle({ query: doctorListQuerySchema }, async ({ query, user }) => {
  const { items, meta } = await service.listDoctors(query, user);
  return { data: items, meta };
});

export const getById = handle({ params: idParamSchema }, async ({ params, user }) => ({
  data: await service.getDoctor(params.id, user),
}));

export const slots = handle({ params: idParamSchema, query: slotsQuerySchema }, async ({ params, query, user }) => ({
  data: await service.getDoctorSlots(params.id, query.date, user),
}));

export const availability = handle({ params: idParamSchema, query: monthQuerySchema }, async ({ params, query, user }) => ({
  data: await service.getMonthAvailability(params.id, query.month, user),
}));

export const create = handle({ body: createDoctorSchema }, async ({ body }) => ({
  status: 201,
  message: 'Doctor added successfully',
  data: await service.createDoctor(body),
}));

export const update = handle({ params: idParamSchema, body: updateDoctorSchema }, async ({ params, body }) => ({
  message: 'Doctor updated successfully',
  data: await service.updateDoctor(params.id, body),
}));

export const setStatus = handle({ params: idParamSchema, body: statusSchema }, async ({ params, body }) => {
  const result = await service.setDoctorStatus(params.id, body.isActive);
  const suffix = result.cancelledAppointments > 0 ? ` and ${result.cancelledAppointments} upcoming appointment(s) cancelled` : '';
  return { message: `Doctor ${body.isActive ? 'activated' : 'deactivated'}${suffix}`, data: result };
});
