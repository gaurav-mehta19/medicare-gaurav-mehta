import { handle } from '../../http/handle';
import { idParamSchema } from '../../utils/schemas';
import {
  createLabBookingSchema,
  createLabTestSchema,
  labBookingListQuerySchema,
  labStatusSchema,
  labTestListQuerySchema,
  updateLabTestSchema,
} from './lab.schema';
import * as service from './lab.service';

export const listTests = handle({ query: labTestListQuerySchema }, async ({ query, user }) => {
  const { items, meta } = await service.listLabTests(query, user);
  return { data: items, meta };
});

export const createTest = handle({ body: createLabTestSchema }, async ({ body }) => ({
  status: 201,
  message: 'Lab test added',
  data: await service.createLabTest(body),
}));

export const updateTest = handle({ params: idParamSchema, body: updateLabTestSchema }, async ({ params, body }) => ({
  message: 'Lab test updated',
  data: await service.updateLabTest(params.id, body),
}));

export const listBookings = handle({ query: labBookingListQuerySchema }, async ({ query, user }) => {
  const { items, meta } = await service.listLabBookings(query, user);
  return { data: items, meta };
});

export const createBooking = handle({ body: createLabBookingSchema }, async ({ body, user }) => ({
  status: 201,
  message: 'Lab test booked successfully',
  data: await service.createLabBooking(body, user),
}));

export const updateBookingStatus = handle({ params: idParamSchema, body: labStatusSchema }, async ({ params, body, req }) => ({
  message: body.status === 'REPORT_READY' ? 'Report marked as ready' : 'Sample marked as collected',
  data: await service.updateLabBookingStatus(params.id, body, req.file?.filename),
}));

export const downloadReport = handle({ params: idParamSchema }, async ({ params, user, res }) => {
  await service.streamLabReport(params.id, user, res);
});
