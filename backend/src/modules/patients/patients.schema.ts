import { Gender } from '@prisma/client';
import { z } from 'zod';
import { listQuerySchema } from '../../utils/pagination';
import { emailSchema, nameSchema, optionalText, passwordSchema, phoneSchema } from '../../utils/schemas';

export const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'] as const;

const emptyToNull = z.literal('').transform(() => null);

export const patientProfileShape = {
  age: z
    .union([
      emptyToNull,
      z.null(),
      z.coerce.number().int('Age must be a whole number').min(0, 'Age cannot be negative').max(130, 'Enter a valid age'),
    ])
    .optional(),
  gender: z.union([emptyToNull, z.null(), z.enum(Gender)]).optional(),
  bloodGroup: z.union([emptyToNull, z.null(), z.enum(BLOOD_GROUPS)]).optional(),
  address: optionalText(300),
  allergies: optionalText(300),
  emergencyContact: z.union([emptyToNull, z.null(), phoneSchema]).optional(),
};

export const patientListQuerySchema = listQuerySchema.extend({
  status: z.enum(['active', 'inactive', 'all']).default('all'),
});

export const createPatientSchema = z.object({
  name: nameSchema,
  email: emailSchema,
  password: passwordSchema,
  phone: phoneSchema,
  ...patientProfileShape,
});

export const updatePatientSchema = z
  .object({ name: nameSchema, phone: phoneSchema, ...patientProfileShape })
  .partial()
  .refine((value) => Object.keys(value).length > 0, 'Provide at least one field to update');

export type PatientListQuery = z.infer<typeof patientListQuerySchema>;
export type CreatePatientInput = z.infer<typeof createPatientSchema>;
export type UpdatePatientInput = z.infer<typeof updatePatientSchema>;
