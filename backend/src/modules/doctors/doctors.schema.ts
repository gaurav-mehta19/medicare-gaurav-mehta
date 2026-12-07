import { z } from 'zod';
import { listQuerySchema } from '../../utils/pagination';
import { dateSchema, emailSchema, moneySchema, nameSchema, passwordSchema, phoneSchema } from '../../utils/schemas';
import { timingsSchema } from './schedule';

export const doctorListQuerySchema = listQuerySchema
  .extend({
    specialization: z.string().trim().max(80).optional(),
    minExperience: z.coerce.number().int().min(0).optional(),
    minRating: z.coerce.number().min(0).max(5).optional(),
    minFee: z.coerce.number().min(0).optional(),
    maxFee: z.coerce.number().min(0).optional(),
    availability: z.enum(['today', 'tomorrow']).optional(),
    sort: z.enum(['rating', 'fee_asc', 'fee_desc', 'experience', 'name']).default('rating'),
    status: z.enum(['active', 'inactive', 'all']).default('all'),
  })
  .refine((query) => query.minFee === undefined || query.maxFee === undefined || query.minFee <= query.maxFee, {
    message: 'Minimum fee cannot be greater than maximum fee',
    path: ['minFee'],
  });

export const slotsQuerySchema = z.object({ date: dateSchema });

export const monthQuerySchema = z.object({
  month: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'Month must be in YYYY-MM format'),
});

const doctorProfileShape = {
  specialization: z.string({ error: 'Specialization is required' }).trim().min(2, 'Specialization is required').max(80),
  qualifications: z.string({ error: 'Qualifications are required' }).trim().min(2, 'Qualifications are required').max(200),
  experienceYears: z.coerce
    .number({ error: 'Experience is required' })
    .int('Experience must be a whole number')
    .min(0, 'Experience cannot be negative')
    .max(70, 'Experience looks too high'),
  consultationFee: moneySchema,
  bio: z.string().trim().max(1000, 'Bio must be at most 1000 characters').default(''),
  timings: timingsSchema,
};

export const doctorProfileSchema = z.object(doctorProfileShape);

export const createDoctorSchema = z.object({
  name: nameSchema,
  email: emailSchema,
  password: passwordSchema,
  phone: phoneSchema,
  ...doctorProfileShape,
});

export const updateDoctorSchema = z
  .object({ name: nameSchema, phone: phoneSchema, ...doctorProfileShape })
  .partial()
  .refine((value) => Object.keys(value).length > 0, 'Provide at least one field to update');

export const statusSchema = z.object({ isActive: z.boolean({ error: 'isActive must be true or false' }) });

export type DoctorListQuery = z.infer<typeof doctorListQuerySchema>;
export type CreateDoctorInput = z.infer<typeof createDoctorSchema>;
export type UpdateDoctorInput = z.infer<typeof updateDoctorSchema>;
