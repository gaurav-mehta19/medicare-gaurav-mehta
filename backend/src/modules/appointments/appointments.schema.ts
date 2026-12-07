import { AppointmentStatus } from '@prisma/client';
import { z } from 'zod';
import { listQuerySchema } from '../../utils/pagination';
import { dateSchema, timeSchema } from '../../utils/schemas';

export const appointmentListQuerySchema = listQuerySchema.extend({
  scope: z.enum(['upcoming', 'past', 'all']).default('all'),
  status: z.enum(AppointmentStatus).optional(),
  date: dateSchema.optional(),
  from: dateSchema.optional(),
  to: dateSchema.optional(),
  doctorId: z.coerce.number().int().positive().optional(),
  patientId: z.coerce.number().int().positive().optional(),
});

export const queueQuerySchema = z.object({ date: dateSchema.optional() });

export const bookAppointmentSchema = z.object({
  doctorId: z.coerce.number({ error: 'Doctor is required' }).int().positive('Doctor is required'),
  patientId: z.coerce.number().int().positive().optional(),
  date: dateSchema,
  time: timeSchema,
  reason: z
    .string({ error: 'Reason for visit is required' })
    .trim()
    .min(5, 'Describe the reason for your visit in at least 5 characters')
    .max(500, 'Reason must be at most 500 characters'),
});

export const rescheduleSchema = z.object({ date: dateSchema, time: timeSchema });

export const cancelSchema = z.object({
  reason: z.string().trim().max(300, 'Reason must be at most 300 characters').optional(),
});

export const visitStatusSchema = z.object({
  status: z.enum([AppointmentStatus.COMPLETED, AppointmentStatus.NO_SHOW], {
    error: 'Status must be COMPLETED or NO_SHOW',
  }),
});

export type AppointmentListQuery = z.infer<typeof appointmentListQuerySchema>;
export type BookAppointmentInput = z.infer<typeof bookAppointmentSchema>;
export type RescheduleInput = z.infer<typeof rescheduleSchema>;
