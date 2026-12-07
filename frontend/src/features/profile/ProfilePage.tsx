import { zodResolver } from '@hookform/resolvers/zod';
import { useQuery } from '@tanstack/react-query';
import { KeyRound, Save } from 'lucide-react';
import { useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';
import { profileApi, queryKeys } from '@/api';
import { healthDefaults, healthFieldNames, HealthFields, healthShape, PracticeFields, practiceFieldNames, practiceShape } from '@/components/shared/ProfileFields';
import { TimingsEditor, validateTimings } from '@/components/shared/TimingsEditor';
import { Async, Avatar, Badge, Button, Card, CardBody, CardHeader, Input, PageHeader, Rating } from '@/components/ui';
import { useAuth } from '@/context/AuthContext';
import { useApiMutation } from '@/hooks/useApiMutation';
import { ROLE_LABELS } from '@/lib/constants';
import { formatDate } from '@/lib/format';
import { applyServerErrors, nameField, passwordField, phoneField } from '@/lib/validation';
import type { Profile, Timings } from '@/types';

const accountShape = { name: nameField, phone: phoneField };

const schemaFor = (profile: Profile) =>
  z.object({
    ...accountShape,
    ...(profile.patient ? healthShape : {}),
    ...(profile.doctor ? practiceShape : {}),
  });

const ProfileForm = ({ profile }: { profile: Profile }) => {
  const { refreshUser } = useAuth();
  const [timings, setTimings] = useState<Timings | null>(profile.doctor?.timings ?? null);
  const [timingsError, setTimingsError] = useState<string | null>(null);
  const form = useForm<Record<string, unknown>>({
    resolver: zodResolver(schemaFor(profile)) as never,
    defaultValues: {
      name: profile.name,
      phone: profile.phone ?? '',
      ...(profile.patient ? healthDefaults(profile.patient) : {}),
      ...(profile.doctor
        ? {
            specialization: profile.doctor.specialization,
            qualifications: profile.doctor.qualifications,
            experienceYears: profile.doctor.experienceYears,
            consultationFee: profile.doctor.consultationFee,
            bio: profile.doctor.bio,
          }
        : {}),
    },
  });
  const { register, handleSubmit, setError, formState } = form;
  const errors = formState.errors as Record<string, { message?: string } | undefined>;

  const save = useApiMutation((values: Record<string, unknown>) => profileApi.update(timings ? { ...values, timings } : values), {
    invalidate: [queryKeys.profile, queryKeys.doctors],
    onSuccess: () => void refreshUser(),
    onError: (error) => applyServerErrors(error, setError, ['name', 'phone', ...healthFieldNames, ...practiceFieldNames]),
  });

  const submit = handleSubmit((values) => {
    const problem = timings ? validateTimings(timings) : null;
    setTimingsError(problem);
    if (!problem) save.mutate(values);
  });

  return (
    <FormProvider {...form}>
      <form onSubmit={submit} noValidate className="space-y-6">
        <Card>
          <CardHeader title="Account" description="Your name and contact number are visible to the hospital staff." />
          <CardBody className="grid gap-4 sm:grid-cols-3">
            <Input label="Full name" required error={errors.name?.message} {...register('name')} />
            <Input label="Mobile number" required inputMode="numeric" maxLength={10} error={errors.phone?.message} {...register('phone')} />
            <Input label="Email" value={profile.email} disabled readOnly hint="Login email cannot be changed" />
          </CardBody>
        </Card>

        {profile.patient && (
          <Card>
            <CardHeader title="Health profile" description="Shared with your doctor when you book an appointment." />
            <CardBody>
              <HealthFields />
            </CardBody>
          </Card>
        )}

        {profile.doctor && timings && (
          <>
            <Card>
              <CardHeader title="Practice details" description="Shown to patients on your public profile." />
              <CardBody>
                <PracticeFields />
              </CardBody>
            </Card>
            <Card>
              <CardHeader title="Consultation timings" description="Changes apply to new bookings. Existing appointments are not moved." />
              <CardBody>
                <TimingsEditor value={timings} onChange={setTimings} error={timingsError} />
              </CardBody>
            </Card>
          </>
        )}

        <div className="flex justify-end">
          <Button type="submit" size="lg" loading={save.isPending} leftIcon={<Save className="h-4 w-4" />}>
            Save profile
          </Button>
        </div>
      </form>
    </FormProvider>
  );
};

const passwordSchema = z
  .object({
    currentPassword: z.string().min(1, 'Current password is required'),
    newPassword: passwordField,
    confirmPassword: z.string().min(1, 'Confirm your new password'),
  })
  .refine((values) => values.newPassword === values.confirmPassword, { path: ['confirmPassword'], message: 'Passwords do not match' })
  .refine((values) => values.newPassword !== values.currentPassword, { path: ['newPassword'], message: 'New password must be different from the current one' });

type PasswordValues = z.infer<typeof passwordSchema>;

const PasswordForm = () => {
  const { logout } = useAuth();
  const { register, handleSubmit, setError, formState } = useForm<PasswordValues>({
    resolver: zodResolver(passwordSchema),
    defaultValues: { currentPassword: '', newPassword: '', confirmPassword: '' },
  });
  const { errors } = formState;
  const change = useApiMutation(({ currentPassword, newPassword }: PasswordValues) => profileApi.changePassword({ currentPassword, newPassword }), {
    successMessage: false,
    silentError: true,
    onSuccess: () => {
      toast.success('Password changed. Please sign in with your new password.');
      void logout();
    },
    onError: (error) => {
      if (!applyServerErrors(error, setError, ['currentPassword', 'newPassword'])) setError('currentPassword', { type: 'server', message: error instanceof Error ? error.message : 'Could not change password' });
    },
  });

  return (
    <Card>
      <CardHeader title="Change password" description="You will be signed out of all devices after changing your password." />
      <CardBody>
        <form onSubmit={handleSubmit((values) => change.mutate(values))} noValidate className="grid gap-4 sm:grid-cols-3">
          <Input label="Current password" required type="password" autoComplete="current-password" error={errors.currentPassword?.message} {...register('currentPassword')} />
          <Input label="New password" required type="password" autoComplete="new-password" error={errors.newPassword?.message} {...register('newPassword')} />
          <Input label="Confirm new password" required type="password" autoComplete="new-password" error={errors.confirmPassword?.message} {...register('confirmPassword')} />
          <div className="sm:col-span-3">
            <Button type="submit" variant="outline" loading={change.isPending} leftIcon={<KeyRound className="h-4 w-4" />}>
              Update password
            </Button>
          </div>
        </form>
      </CardBody>
    </Card>
  );
};

const ProfilePage = () => {
  const profile = useQuery({ queryKey: queryKeys.profile, queryFn: profileApi.get });

  return (
    <>
      <PageHeader title="Profile" description="Manage your account details and password." />
      <Async query={profile}>
        {(data) => (
          <div className="space-y-6">
            <Card>
              <CardBody className="flex flex-wrap items-center gap-4">
                <Avatar name={data.name} size="xl" />
                <div className="min-w-0 flex-1">
                  <h2 className="truncate text-xl font-bold text-slate-900">{data.name}</h2>
                  <p className="truncate text-sm text-slate-500">{data.email}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <Badge tone="brand">{ROLE_LABELS[data.role]}</Badge>
                    {data.doctor && <Badge tone="blue">{data.doctor.specialization}</Badge>}
                    {data.doctor && <Rating value={data.doctor.rating} count={data.doctor.ratingCount} />}
                    <span className="text-xs text-slate-400">Member since {formatDate(data.joinedAt)}</span>
                  </div>
                </div>
              </CardBody>
            </Card>
            <ProfileForm key={data.id} profile={data} />
            <PasswordForm />
          </div>
        )}
      </Async>
    </>
  );
};

export default ProfilePage;
