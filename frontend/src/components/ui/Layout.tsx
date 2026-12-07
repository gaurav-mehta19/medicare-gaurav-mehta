import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import type { Tone } from '@/lib/constants';
import { Card } from './Card';
import { Skeleton } from './Feedback';

type PageHeaderProps = { title: string; description?: string; actions?: ReactNode };

export const PageHeader = ({ title, description, actions }: PageHeaderProps) => (
  <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
    <div className="min-w-0">
      <h1 className="text-2xl font-bold tracking-tight text-slate-900">{title}</h1>
      {description && <p className="mt-1 text-sm text-slate-500">{description}</p>}
    </div>
    {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
  </div>
);

const iconTones: Record<Tone, string> = {
  brand: 'bg-brand-50 text-brand-700',
  green: 'bg-emerald-50 text-emerald-600',
  amber: 'bg-amber-50 text-amber-600',
  red: 'bg-red-50 text-red-600',
  blue: 'bg-blue-50 text-blue-600',
  slate: 'bg-slate-100 text-slate-600',
  violet: 'bg-violet-50 text-violet-600',
};

type StatCardProps = { label: string; value: ReactNode; hint?: ReactNode; icon: LucideIcon; tone?: Tone; loading?: boolean };

export const StatCard = ({ label, value, hint, icon: Icon, tone = 'brand', loading }: StatCardProps) => (
  <Card className="p-5">
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0">
        <p className="text-sm font-medium text-slate-500">{label}</p>
        {loading ? <Skeleton className="mt-2 h-8 w-20" /> : <p className="mt-1 truncate text-2xl font-bold tracking-tight text-slate-900">{value}</p>}
        {hint && !loading && <p className="mt-1 text-xs font-medium text-slate-500">{hint}</p>}
      </div>
      <span className={cn('flex h-11 w-11 shrink-0 items-center justify-center rounded-xl', iconTones[tone])}>
        <Icon className="h-5 w-5" aria-hidden />
      </span>
    </div>
  </Card>
);

export const StatGrid = ({ children }: { children: ReactNode }) => <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">{children}</div>;

export const Toolbar = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div className={cn('flex flex-wrap items-center gap-3 border-b border-slate-100 px-5 py-4', className)}>{children}</div>
);

export const DetailList = ({ items, columns = 2 }: { items: [string, ReactNode][]; columns?: 1 | 2 | 3 }) => (
  <dl className={cn('grid gap-x-6 gap-y-4', columns === 1 ? 'grid-cols-1' : columns === 2 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-2 sm:grid-cols-3')}>
    {items.map(([label, value]) => (
      <div key={label} className="min-w-0">
        <dt className="text-xs font-medium tracking-wide text-slate-500 uppercase">{label}</dt>
        <dd className="mt-1 text-sm font-medium break-words text-slate-900">{value || <span className="font-normal text-slate-400">Not provided</span>}</dd>
      </div>
    ))}
  </dl>
);
