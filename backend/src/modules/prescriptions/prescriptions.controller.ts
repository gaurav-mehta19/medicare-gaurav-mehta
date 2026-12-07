import { handle } from '../../http/handle';
import { idParamSchema } from '../../utils/schemas';
import { createPrescriptionSchema, prescriptionListQuerySchema, updatePrescriptionSchema } from './prescriptions.schema';
import * as service from './prescriptions.service';

export const list = handle({ query: prescriptionListQuerySchema }, async ({ query, user }) => {
  const { items, meta } = await service.listPrescriptions(query, user);
  return { data: items, meta };
});

export const getById = handle({ params: idParamSchema }, async ({ params, user }) => ({
  data: await service.getPrescription(params.id, user),
}));

export const create = handle({ body: createPrescriptionSchema }, async ({ body, user }) => ({
  status: 201,
  message: 'Prescription saved and shared with the patient',
  data: await service.createPrescription(body, user),
}));

export const update = handle({ params: idParamSchema, body: updatePrescriptionSchema }, async ({ params, body, user }) => ({
  message: 'Prescription updated',
  data: await service.updatePrescription(params.id, body, user),
}));

export const downloadPdf = handle({ params: idParamSchema }, async ({ params, user, res }) => {
  await service.streamPrescriptionPdf(params.id, user, res);
});
