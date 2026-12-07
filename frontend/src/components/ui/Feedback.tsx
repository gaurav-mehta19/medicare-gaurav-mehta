import { AlertTriangle, Inbox, Loader2, RefreshCw, type LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { errorMessage } from '@/lib/validation';
import { Button } from './Button';

export const Spinner = ({ className }: { className?: string }) => <Loader2 className={cn('h-5 w-5 animate-spin text-brand-600', className)} aria-label="Loading" />;

export const PageLoader = ({ label = 'Loading' }: { label?: string }) => (
  <div className="flex min-h-[50vh] flex-col items-center justify-center gap-3 text-sm text-slate-500" role="status">
    <Spinner className="h-7 w-7" />
    {label}
  </div>
);

export const Skeleton = ({ className }: { className?: string }) => <div className={cn('animate-pulse rounded-lg bg-slate-200/80', className)} aria-hidden />;

export const SkeletonCards = ({ count = 6, className }: { count?: number; className?: string }) => (
  <>
    {Array.from({ length: count }, (_, index) => (
      <Skeleton key={index} className={cn('h-44 rounded-2xl', className)} />
    ))}
  </>
);

type EmptyStateProps = { icon?: LucideIcon; title: string; description?: string; action?: ReactNode; className?: string };

export const EmptyState = ({ icon: Icon = Inbox, title, description, action, className }: EmptyStateProps) => (
  <div className={cn('flex flex-col items-center justify-center px-6 py-12 text-center', className)}>
    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-400">
      <Icon className="h-6 w-6" aria-hidden />
    </div>
    <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
    {description && <p className="mt-1 max-w-sm text-sm text-slate-500">{description}</p>}
    {action && <div className="mt-5">{action}</div>}
  </div>
);

type ErrorStateProps = { error: unknown; onRetry?: () => void; className?: string };

export const ErrorState = ({ error, onRetry, className }: ErrorStateProps) => (
  <div className={cn('flex flex-col items-center justify-center px-6 py-12 text-center', className)} role="alert">
    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-red-500">
      <AlertTriangle className="h-6 w-6" aria-hidden />
    </div>
    <h3 className="text-sm font-semibold text-slate-900">We could not load this</h3>
    <p className="mt-1 max-w-sm text-sm text-slate-500">{errorMessage(error)}</p>
    {onRetry && (
      <Button variant="outline" size="sm" className="mt-5" leftIcon={<RefreshCw className="h-3.5 w-3.5" />} onClick={onRetry}>
        Try again
      </Button>
    )}
  </div>
);

type AsyncProps<T> = {
  query: { data: T | undefined; isPending: boolean; isError: boolean; error: unknown; refetch: () => unknown };
  loading?: ReactNode;
  isEmpty?: (data: T) => boolean;
  empty?: ReactNode;
  children: (data: T) => ReactNode;
};

export const Async = <T,>({ query, loading, isEmpty, empty, children }: AsyncProps<T>) => {
  if (query.isPending) return <>{loading ?? <PageLoader />}</>;
  if (query.isError || query.data === undefined) return <ErrorState error={query.error} onRetry={() => void query.refetch()} />;
  if (isEmpty?.(query.data)) return <>{empty}</>;
  return <>{children(query.data)}</>;
};
