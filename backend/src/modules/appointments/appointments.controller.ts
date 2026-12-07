import { handle } from '../../http/handle';
import { idParamSchema } from '../../utils/schemas';
import {
  appointmentListQuerySchema,
  bookAppointmentSchema,
  cancelSchema,
  queueQuerySchema,
  rescheduleSchema,
  visitStatusSchema,
} from './appointments.schema';
import * as service from './appointments.service';

export const list = handle({ query: appointmentListQuerySchema }, async ({ query, user }) => {
  const { items, meta } = await service.listAppointments(query, user);
  return { data: items, meta };
});

export const queue = handle({ query: queueQuerySchema }, async ({ query, user }) => ({
  data: await service.getQueue(user, query.date),
}));

export const getById = handle({ params: idParamSchema }, async ({ params, user }) => ({
  data: await service.getAppointment(params.id, user),
}));

export const book = handle({ body: bookAppointmentSchema }, async ({ body, user }) => ({
  status: 201,
  message: 'Appointment booked successfully',
  data: await service.bookAppointment(body, user),
}));

export const cancel = handle({ params: idParamSchema, body: cancelSchema }, async ({ params, body, user }) => ({
  message: 'Appointment cancelled',
  data: await service.cancelAppointment(params.id, body.reason, user),
}));

export const reschedule = handle({ params: idParamSchema, body: rescheduleSchema }, async ({ params, body, user }) => ({
  message: 'Appointment rescheduled',
  data: await service.rescheduleAppointment(params.id, body, user),
}));

export const updateStatus = handle({ params: idParamSchema, body: visitStatusSchema }, async ({ params, body, user }) => ({
  message: body.status === 'COMPLETED' ? 'Visit marked as completed' : 'Appointment marked as no-show',
  data: await service.updateVisitStatus(params.id, body.status, user),
}));
