import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';

export const Card = ({ className, ...props }: HTMLAttributes<HTMLDivElement>) => (
  <div className={cn('rounded-2xl border border-slate-200 bg-white shadow-card', className)} {...props} />
);

type CardHeaderProps = { title: string; description?: string; action?: ReactNode; className?: string };

export const CardHeader = ({ title, description, action, className }: CardHeaderProps) => (
  <div className={cn('flex flex-wrap items-start justify-between gap-3 px-5 pt-5', className)}>
    <div className="min-w-0">
      <h2 className="text-base font-semibold text-slate-900">{title}</h2>
      {description && <p className="mt-0.5 text-sm text-slate-500">{description}</p>}
    </div>
    {action}
  </div>
);

export const CardBody = ({ className, ...props }: HTMLAttributes<HTMLDivElement>) => <div className={cn('p-5', className)} {...props} />;
