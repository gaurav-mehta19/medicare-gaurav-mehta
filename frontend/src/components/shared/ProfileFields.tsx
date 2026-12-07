import { useQuery } from '@tanstack/react-query';
import { useFormContext } from 'react-hook-form';
import { z } from 'zod';
import { doctorApi, queryKeys } from '@/api';
import { Input, Select, Textarea } from '@/components/ui';
import { BLOOD_GROUPS, GENDERS } from '@/lib/constants';
import { titleCase } from '@/lib/format';
import { moneyField, optionalPhoneField } from '@/lib/validation';
import type { PatientHealth } from '@/types';

export const healthShape = {
  age: z
    .string()
    .trim()
    .refine((value) => value === '' || (/^\d{1,3}$/.test(value) && Number(value) <= 130), 'Enter a valid age'),
  gender: z.enum(['', ...GENDERS]),
  bloodGroup: z.enum(['', ...BLOOD_GROUPS]),
  address: z.string().trim().max(300, 'Address is too long'),
  allergies: z.string().trim().max(300, 'Allergies text is too long'),
  emergencyContact: optionalPhoneField,
};

const healthSchema = z.object(healthShape);
export type HealthValues = z.infer<typeof healthSchema>;

export const healthDefaults = (health?: PatientHealth | null): HealthValues => ({
  age: health?.age == null ? '' : String(health.age),
  gender: health?.gender ?? '',
  bloodGroup: (health?.bloodGroup as HealthValues['bloodGroup'] | null | undefined) ?? '',
  address: health?.address ?? '',
  allergies: health?.allergies ?? '',
  emergencyContact: health?.emergencyContact ?? '',
});

export const healthFieldNames = ['age', 'gender', 'bloodGroup', 'address', 'allergies', 'emergencyContact'] as const;

export const HealthFields = () => {
  const { register, formState } = useFormContext<HealthValues>();
  const { errors } = formState;

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      <Input label="Age" type="number" min={0} max={130} placeholder="32" error={errors.age?.message} {...register('age')} />
      <Select label="Gender" error={errors.gender?.message} {...register('gender')}>
        <option value="">Not specified</option>
        {GENDERS.map((gender) => (
          <option key={gender} value={gender}>
            {titleCase(gender)}
          </option>
        ))}
      </Select>
      <Select label="Blood group" error={errors.bloodGroup?.message} {...register('bloodGroup')}>
        <option value="">Not known</option>
        {BLOOD_GROUPS.map((group) => (
          <option key={group} value={group}>
            {group}
          </option>
        ))}
      </Select>
      <Input label="Emergency contact" inputMode="numeric" maxLength={10} placeholder="10-digit mobile" error={errors.emergencyContact?.message} wrapperClassName="sm:col-span-1" {...register('emergencyContact')} />
      <Input label="Allergies" placeholder="e.g. Penicillin" error={errors.allergies?.message} wrapperClassName="sm:col-span-2" {...register('allergies')} />
      <Textarea label="Address" rows={2} maxLength={300} error={errors.address?.message} wrapperClassName="sm:col-span-3" {...register('address')} />
    </div>
  );
};

export const practiceShape = {
  specialization: z.string().min(1, 'Select a specialization'),
  qualifications: z.string().trim().min(2, 'Qualifications are required').max(200, 'Qualifications are too long'),
  experienceYears: z.coerce.number<number>('Experience is required').int('Use whole years').min(0, 'Cannot be negative').max(70, 'Experience looks too high'),
  consultationFee: moneyField,
  bio: z.string().trim().max(1000, 'Bio is too long'),
};

const practiceSchema = z.object(practiceShape);
export type PracticeValues = z.infer<typeof practiceSchema>;
export const practiceFieldNames = ['specialization', 'qualifications', 'experienceYears', 'consultationFee', 'bio'] as const;

export const PracticeFields = () => {
  const { register, formState } = useFormContext<PracticeValues>();
  const { errors } = formState;
  const specializations = useQuery({ queryKey: queryKeys.specializations, queryFn: doctorApi.specializations, staleTime: 5 * 60_000 });

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Select label="Specialization" required error={errors.specialization?.message} disabled={specializations.isPending} {...register('specialization')}>
        <option value="">{specializations.isPending ? 'Loading' : 'Select specialization'}</option>
        {specializations.data?.map((specialization) => (
          <option key={specialization.id} value={specialization.name}>
            {specialization.name}
          </option>
        ))}
      </Select>
      <Input label="Qualifications" required placeholder="MBBS, MD (Medicine)" error={errors.qualifications?.message} {...register('qualifications')} />
      <Input label="Experience (years)" required type="number" min={0} max={70} error={errors.experienceYears?.message} {...register('experienceYears')} />
      <Input label="Consultation fee (₹)" required type="number" min={0} step="1" error={errors.consultationFee?.message} {...register('consultationFee')} />
      <Textarea label="Bio" rows={3} maxLength={1000} placeholder="Short introduction shown on the doctor profile" error={errors.bio?.message} wrapperClassName="sm:col-span-2" {...register('bio')} />
    </div>
  );
};
