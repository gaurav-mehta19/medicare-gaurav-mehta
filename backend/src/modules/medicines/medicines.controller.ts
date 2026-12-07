import { handle } from '../../http/handle';
import { idParamSchema } from '../../utils/schemas';
import { createMedicineSchema, medicineListQuerySchema, updateMedicineSchema } from './medicines.schema';
import * as service from './medicines.service';

export const list = handle({ query: medicineListQuerySchema }, async ({ query, user }) => {
  const { items, meta } = await service.listMedicines(query, user);
  return { data: items, meta };
});

export const categories = handle({}, async () => ({ data: await service.listCategories() }));

export const alerts = handle({}, async () => ({ data: await service.getStockAlerts() }));

export const getById = handle({ params: idParamSchema }, async ({ params, user }) => ({
  data: await service.getMedicine(params.id, user),
}));

export const create = handle({ body: createMedicineSchema }, async ({ body }) => ({
  status: 201,
  message: 'Medicine added to inventory',
  data: await service.createMedicine(body),
}));

export const update = handle({ params: idParamSchema, body: updateMedicineSchema }, async ({ params, body }) => ({
  message: 'Medicine updated',
  data: await service.updateMedicine(params.id, body),
}));

export const archive = handle({ params: idParamSchema }, async ({ params }) => ({
  message: 'Medicine archived. Existing prescriptions and orders keep their history.',
  data: await service.archiveMedicine(params.id),
}));
