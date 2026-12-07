import type { FieldValues, Path, UseFormSetError } from 'react-hook-form';
import { z } from 'zod';
import { ApiError } from './http';
import { PHONE_PATTERN } from './constants';

export const emailField = z.string().trim().min(1, 'Email is required').pipe(z.email('Enter a valid email address'));
export const passwordField = z.string().min(6, 'Password must be at least 6 characters').max(72, 'Password is too long');
export const nameField = z.string().trim().min(2, 'Name must be at least 2 characters').max(120, 'Name is too long');
export const phoneField = z.string().trim().regex(PHONE_PATTERN, 'Enter a valid 10-digit mobile number');
export const optionalPhoneField = z.union([z.literal(''), phoneField]);
export const moneyField = z.coerce.number<number>('Enter a valid amount').min(0, 'Amount cannot be negative');
export const dateField = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Pick a valid date');

export const applyServerErrors = <T extends FieldValues>(error: unknown, setError: UseFormSetError<T>, fields: readonly Path<T>[]) => {
  if (!(error instanceof ApiError)) return false;
  let applied = false;
  for (const field of fields) {
    const message = error.fieldErrors[field];
    if (message) {
      setError(field, { type: 'server', message });
      applied = true;
    }
  }
  return applied;
};

export const errorMessage = (error: unknown) =>
  error instanceof Error ? error.message : 'Something went wrong. Please try again.';
