import { LabBookingStatus } from '@prisma/client';
import { z } from 'zod';
import { listQuerySchema } from '../../utils/pagination';
import { dateSchema, moneySchema } from '../../utils/schemas';

export const labTestListQuerySchema = listQuerySchema.extend({
  status: z.enum(['active', 'inactive', 'all']).default('active'),
});

const labTestShape = {
  name: z.string({ error: 'Test name is required' }).trim().min(2, 'Test name is required').max(120),
  description: z.string().trim().max(1000, 'Description must be at most 1000 characters').default(''),
  price: moneySchema,
  turnaroundHours: z.coerce
    .number({ error: 'Turnaround time is required' })
    .int('Turnaround must be whole hours')
    .min(1, 'Turnaround must be at least 1 hour')
    .max(720, 'Turnaround cannot exceed 30 days'),
};

export const createLabTestSchema = z.object(labTestShape);

export const updateLabTestSchema = z
  .object({ ...labTestShape, isActive: z.boolean() })
  .partial()
  .refine((value) => Object.keys(value).length > 0, 'Provide at least one field to update');

export const labBookingListQuerySchema = listQuerySchema.extend({
  status: z.enum(LabBookingStatus).optional(),
});

export const createLabBookingSchema = z.object({
  labTestId: z.coerce.number({ error: 'Select a lab test' }).int().positive('Select a lab test'),
  bookingDate: dateSchema,
  patientId: z.coerce.number().int().positive().optional(),
});

export const labStatusSchema = z.object({
  status: z.enum([LabBookingStatus.SAMPLE_COLLECTED, LabBookingStatus.REPORT_READY], {
    error: 'Status must be SAMPLE_COLLECTED or REPORT_READY',
  }),
  resultSummary: z.string().trim().max(2000, 'Summary must be at most 2000 characters').optional(),
});

export type LabTestListQuery = z.infer<typeof labTestListQuerySchema>;
export type CreateLabTestInput = z.infer<typeof createLabTestSchema>;
export type UpdateLabTestInput = z.infer<typeof updateLabTestSchema>;
export type LabBookingListQuery = z.infer<typeof labBookingListQuerySchema>;
export type CreateLabBookingInput = z.infer<typeof createLabBookingSchema>;
export type LabStatusInput = z.infer<typeof labStatusSchema>;
