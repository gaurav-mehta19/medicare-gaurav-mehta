import { z } from 'zod';
import { listQuerySchema } from '../../utils/pagination';

const shortText = (label: string) =>
  z.string({ error: `${label} is required` }).trim().min(1, `${label} is required`).max(60, `${label} must be at most 60 characters`);

const prescriptionItemSchema = z.object({
  medicineId: z.coerce.number({ error: 'Medicine is required' }).int().positive('Medicine is required'),
  dose: shortText('Dose'),
  frequency: shortText('Frequency'),
  duration: shortText('Duration'),
  quantity: z.coerce
    .number({ error: 'Quantity is required' })
    .int('Quantity must be a whole number')
    .min(1, 'Quantity must be at least 1')
    .max(200, 'Quantity cannot exceed 200'),
});

const prescriptionShape = {
  diagnosis: z.string().trim().max(300, 'Diagnosis must be at most 300 characters').default(''),
  notes: z.string().trim().max(2000, 'Advice must be at most 2000 characters').default(''),
  items: z
    .array(prescriptionItemSchema, { error: 'Add at least one medicine' })
    .min(1, 'Add at least one medicine')
    .max(20, 'A prescription can contain at most 20 medicines')
    .refine((items) => new Set(items.map((item) => item.medicineId)).size === items.length, 'Each medicine can be prescribed only once'),
  labTestIds: z.array(z.coerce.number().int().positive()).max(10, 'At most 10 lab tests can be ordered').default([]),
};

export const prescriptionListQuerySchema = listQuerySchema.extend({
  patientId: z.coerce.number().int().positive().optional(),
});

export const createPrescriptionSchema = z.object({
  appointmentId: z.coerce.number({ error: 'Appointment is required' }).int().positive('Appointment is required'),
  ...prescriptionShape,
});

export const updatePrescriptionSchema = z.object(prescriptionShape);

export type PrescriptionListQuery = z.infer<typeof prescriptionListQuerySchema>;
export type CreatePrescriptionInput = z.infer<typeof createPrescriptionSchema>;
export type UpdatePrescriptionInput = z.infer<typeof updatePrescriptionSchema>;
