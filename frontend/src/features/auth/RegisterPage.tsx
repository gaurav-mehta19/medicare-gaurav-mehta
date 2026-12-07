import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router';
import { toast } from 'sonner';
import { z } from 'zod';
import { Button, Input } from '@/components/ui';
import { useAuth } from '@/context/AuthContext';
import { applyServerErrors, emailField, errorMessage, nameField, passwordField, phoneField } from '@/lib/validation';
import { AuthShell } from './AuthShell';

const schema = z
  .object({ name: nameField, email: emailField, phone: phoneField, password: passwordField, confirmPassword: z.string().min(1, 'Confirm your password') })
  .refine((values) => values.password === values.confirmPassword, { message: 'Passwords do not match', path: ['confirmPassword'] });

type FormValues = z.infer<typeof schema>;

const RegisterPage = () => {
  const { register: createAccount } = useAuth();
  const [formError, setFormError] = useState<string | null>(null);
  const { register, handleSubmit, setError, formState } = useForm<FormValues>({ resolver: zodResolver(schema), mode: 'onTouched' });
  const { errors } = formState;

  const onSubmit = handleSubmit(async ({ confirmPassword: _confirm, ...values }) => {
    setFormError(null);
    try {
      const user = await createAccount(values);
      toast.success(`Welcome to MediCare, ${user.name.split(' ')[0]}`);
    } catch (error) {
      if (!applyServerErrors(error, setError, ['name', 'email', 'phone', 'password'])) setFormError(errorMessage(error));
    }
  });

  return (
    <AuthShell
      title="Create your patient account"
      subtitle="Book doctors, view prescriptions and order medicines"
      aside={<p className="text-sm text-brand-100">Self sign-up is for patients. Doctors, pharmacists and admins receive their accounts from the hospital admin.</p>}
    >
      <form onSubmit={onSubmit} className="space-y-4" noValidate>
        {formError && (
          <div role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-sm font-medium text-red-700">
            {formError}
          </div>
        )}
        <Input label="Full name" autoComplete="name" placeholder="Priya Patel" required error={errors.name?.message} {...register('name')} />
        <Input label="Email address" type="email" autoComplete="email" placeholder="you@example.com" required error={errors.email?.message} {...register('email')} />
        <Input label="Mobile number" type="tel" inputMode="numeric" maxLength={10} placeholder="10-digit mobile number" required error={errors.phone?.message} {...register('phone')} />
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="Password" type="password" autoComplete="new-password" required hint="At least 6 characters" error={errors.password?.message} {...register('password')} />
          <Input label="Confirm password" type="password" autoComplete="new-password" required error={errors.confirmPassword?.message} {...register('confirmPassword')} />
        </div>
        <Button type="submit" size="lg" fullWidth loading={formState.isSubmitting}>
          Create account
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-600">
        Already registered?{' '}
        <Link to="/login" className="font-semibold text-brand-700 hover:underline">
          Sign in
        </Link>
      </p>
    </AuthShell>
  );
};

export default RegisterPage;
