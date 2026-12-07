import { z } from 'zod';
import { listQuerySchema } from '../../utils/pagination';
import { dateSchema, moneySchema } from '../../utils/schemas';

export const medicineListQuerySchema = listQuerySchema.extend({
  category: z.string().trim().max(60).optional(),
  stock: z.enum(['in', 'low', 'out', 'expired']).optional(),
  status: z.enum(['active', 'inactive', 'all']).default('active'),
});

const medicineShape = {
  name: z.string({ error: 'Name is required' }).trim().min(2, 'Name must be at least 2 characters').max(120),
  category: z.string({ error: 'Category is required' }).trim().min(2, 'Category is required').max(60),
  description: z.string().trim().max(1000, 'Description must be at most 1000 characters').default(''),
  price: moneySchema,
  stock: z.coerce
    .number({ error: 'Stock is required' })
    .int('Stock must be a whole number')
    .min(0, 'Stock cannot be negative')
    .max(1_000_000, 'Stock is too large'),
  expiryDate: dateSchema,
};

export const createMedicineSchema = z.object(medicineShape);

export const updateMedicineSchema = z
  .object({ ...medicineShape, isActive: z.boolean() })
  .partial()
  .refine((value) => Object.keys(value).length > 0, 'Provide at least one field to update');

export type MedicineListQuery = z.infer<typeof medicineListQuerySchema>;
export type CreateMedicineInput = z.infer<typeof createMedicineSchema>;
export type UpdateMedicineInput = z.infer<typeof updateMedicineSchema>;
