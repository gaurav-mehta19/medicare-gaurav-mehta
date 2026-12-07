import { zodResolver } from '@hookform/resolvers/zod';
import { ChevronRight, HeartPulse, Pill, ShieldCheck, Stethoscope, type LucideIcon } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router';
import { toast } from 'sonner';
import { z } from 'zod';
import { Button, Input } from '@/components/ui';
import { useAuth } from '@/context/AuthContext';
import { cn } from '@/lib/cn';
import { ROLE_LABELS } from '@/lib/constants';
import { emailField, errorMessage } from '@/lib/validation';
import type { Role } from '@/types';
import { AuthShell } from './AuthShell';

const schema = z.object({ email: emailField, password: z.string().min(1, 'Password is required') });
type FormValues = z.infer<typeof schema>;

const demoAccounts: { role: Role; icon: LucideIcon; email: string; password: string; hint: string }[] = [
  { role: 'PATIENT', icon: HeartPulse, email: 'priya@medicare.in', password: 'patient123', hint: 'Book, order medicines, lab tests' },
  { role: 'DOCTOR', icon: Stethoscope, email: 'dr.rao@medicare.in', password: 'doctor123', hint: "Today's queue and prescriptions" },
  { role: 'PHARMACIST', icon: Pill, email: 'pharma@medicare.in', password: 'pharma123', hint: 'Stock, alerts and order fulfilment' },
  { role: 'ADMIN', icon: ShieldCheck, email: 'admin@medicare.in', password: 'admin123', hint: 'Dashboard, doctors and patients' },
];

const LoginPage = () => {
  const { login } = useAuth();
  const [selectedRole, setSelectedRole] = useState<Role>('PATIENT');
  const [formError, setFormError] = useState<string | null>(null);
  const { register, handleSubmit, setValue, formState } = useForm<FormValues>({ resolver: zodResolver(schema), defaultValues: { email: '', password: '' } });

  const fillDemo = (account: (typeof demoAccounts)[number]) => {
    setSelectedRole(account.role);
    setFormError(null);
    setValue('email', account.email, { shouldValidate: true });
    setValue('password', account.password, { shouldValidate: true });
  };

  const onSubmit = handleSubmit(async (values) => {
    setFormError(null);
    try {
      const user = await login(values);
      toast.success(`Welcome back, ${user.name.split(' ')[0]}`);
    } catch (error) {
      setFormError(errorMessage(error));
    }
  });

  const roleCards = (variant: 'dark' | 'light') => (
    <div className={cn('grid gap-2', variant === 'light' ? 'grid-cols-2' : 'grid-cols-1')}>
      {demoAccounts.map((account) => (
        <button
          key={account.role}
          type="button"
          onClick={() => fillDemo(account)}
          aria-pressed={selectedRole === account.role}
          className={cn(
            'flex items-center gap-3 rounded-xl border p-3 text-left transition-colors',
            variant === 'dark'
              ? selectedRole === account.role
                ? 'border-white bg-white text-brand-900'
                : 'border-white/15 bg-white/5 text-white hover:bg-white/10'
              : selectedRole === account.role
                ? 'border-brand-600 bg-brand-50 text-brand-900'
                : 'border-slate-200 text-slate-700 hover:border-brand-300',
          )}
        >
          <account.icon className="h-5 w-5 shrink-0" />
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-semibold">{ROLE_LABELS[account.role]}</span>
            {variant === 'dark' && <span className="block truncate text-xs opacity-75">{account.hint}</span>}
          </span>
          {variant === 'dark' && <ChevronRight className="h-4 w-4 shrink-0 opacity-60" />}
        </button>
      ))}
    </div>
  );

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to continue to MediCare"
      aside={
        <div>
          <p className="mb-3 text-xs font-semibold tracking-widest text-brand-200 uppercase">Sign in as</p>
          {roleCards('dark')}
        </div>
      }
    >
      <div className="mb-6 lg:hidden">
        <p className="mb-2 text-xs font-semibold tracking-widest text-slate-500 uppercase">Sign in as</p>
        {roleCards('light')}
      </div>

      <form onSubmit={onSubmit} className="space-y-4" noValidate>
        {formError && (
          <div role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-sm font-medium text-red-700">
            {formError}
          </div>
        )}
        <Input label="Email address" type="email" autoComplete="email" placeholder="you@example.com" required error={formState.errors.email?.message} {...register('email')} />
        <Input label="Password" type="password" autoComplete="current-password" placeholder="Enter your password" required error={formState.errors.password?.message} {...register('password')} />
        <div className="flex justify-end">
          <button type="button" className="text-xs font-semibold text-brand-700 hover:underline" onClick={() => toast.info('Password reset is simulated. Ask the hospital admin to reset your password.')}>
            Forgot password?
          </button>
        </div>
        <Button type="submit" size="lg" fullWidth loading={formState.isSubmitting}>
          Sign in as {ROLE_LABELS[selectedRole]}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-600">
        New patient?{' '}
        <Link to="/register" className="font-semibold text-brand-700 hover:underline">
          Create an account
        </Link>
      </p>

      <div className="mt-6 rounded-xl border border-brand-100 bg-brand-50/60 p-4 text-xs text-brand-900">
        <p className="font-semibold">Demo accounts (seed data)</p>
        <p className="mt-1 leading-relaxed text-brand-800">Pick a role above to fill its demo credentials. Doctor, pharmacist and admin accounts are created by the admin or the seed script.</p>
      </div>
    </AuthShell>
  );
};

export default LoginPage;
