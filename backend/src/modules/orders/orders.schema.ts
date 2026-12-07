import { OrderStatus } from '@prisma/client';
import { z } from 'zod';
import { listQuerySchema } from '../../utils/pagination';

export const orderListQuerySchema = listQuerySchema.extend({
  status: z.enum(OrderStatus).optional(),
});

const orderItemSchema = z.object({
  medicineId: z.coerce.number({ error: 'Medicine is required' }).int().positive('Medicine is required'),
  quantity: z.coerce
    .number({ error: 'Quantity is required' })
    .int('Quantity must be a whole number')
    .min(1, 'Quantity must be at least 1')
    .max(100, 'Quantity cannot exceed 100 per medicine'),
});

export const createOrderSchema = z.object({
  prescriptionId: z.coerce.number().int().positive().optional(),
  items: z
    .array(orderItemSchema, { error: 'Add at least one medicine to your order' })
    .min(1, 'Add at least one medicine to your order')
    .max(30, 'An order can contain at most 30 medicines')
    .refine((items) => new Set(items.map((item) => item.medicineId)).size === items.length, 'Each medicine can appear only once in an order'),
});

export const orderStatusSchema = z.object({
  status: z.enum([OrderStatus.DELIVERED, OrderStatus.CANCELLED], { error: 'Status must be DELIVERED or CANCELLED' }),
});

export type OrderListQuery = z.infer<typeof orderListQuerySchema>;
export type CreateOrderInput = z.infer<typeof createOrderSchema>;
