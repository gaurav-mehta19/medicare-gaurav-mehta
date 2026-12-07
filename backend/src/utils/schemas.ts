import { z } from 'zod';
import { DATE_REGEX, PHONE_REGEX, TIME_REGEX } from '../constants';
import { isValidDate } from './datetime';

export const idParamSchema = z.object({ id: z.coerce.number().int().positive('Invalid id') });

export const emailSchema = z
  .string({ error: 'Email is required' })
  .trim()
  .toLowerCase()
  .pipe(z.email('Enter a valid email address').max(160));

export const passwordSchema = z
  .string({ error: 'Password is required' })
  .min(6, 'Password must be at least 6 characters')
  .max(72, 'Password must be at most 72 characters');

export const nameSchema = z
  .string({ error: 'Name is required' })
  .trim()
  .min(2, 'Name must be at least 2 characters')
  .max(120, 'Name must be at most 120 characters');

export const phoneSchema = z
  .string({ error: 'Phone number is required' })
  .trim()
  .regex(PHONE_REGEX, 'Enter a valid 10-digit Indian mobile number');

export const dateSchema = z
  .string({ error: 'Date is required' })
  .regex(DATE_REGEX, 'Date must be in YYYY-MM-DD format')
  .refine(isValidDate, 'Enter a valid calendar date');

export const timeSchema = z.string({ error: 'Time is required' }).regex(TIME_REGEX, 'Time must be in HH:mm format');

export const moneySchema = z.coerce
  .number({ error: 'Enter a valid amount' })
  .min(0, 'Amount cannot be negative')
  .max(1_000_000, 'Amount is too large');

export const booleanQuerySchema = z.enum(['true', 'false']).transform((value) => value === 'true');

export const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max, `Must be at most ${max} characters`)
    .transform((value) => (value === '' ? null : value))
    .nullable()
    .optional();
