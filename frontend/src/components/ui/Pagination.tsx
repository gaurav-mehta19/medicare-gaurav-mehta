import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/cn';
import type { PageMeta } from '@/types';
import { Button } from './Button';

type PaginationProps = { meta: PageMeta; onPageChange: (page: number) => void; className?: string };

export const Pagination = ({ meta, onPageChange, className }: PaginationProps) => {
  if (meta.total === 0) return null;
  const first = (meta.page - 1) * meta.limit + 1;
  const last = Math.min(meta.page * meta.limit, meta.total);

  return (
    <nav className={cn('flex flex-wrap items-center justify-between gap-3 text-sm text-slate-500', className)} aria-label="Pagination">
      <p>
        Showing <span className="font-semibold text-slate-700">{first}</span>-<span className="font-semibold text-slate-700">{last}</span> of{' '}
        <span className="font-semibold text-slate-700">{meta.total}</span>
      </p>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" disabled={!meta.hasPrevious} onClick={() => onPageChange(meta.page - 1)} leftIcon={<ChevronLeft className="h-3.5 w-3.5" />}>
          Previous
        </Button>
        <span className="px-1 text-xs font-medium text-slate-600">
          Page {meta.page} of {meta.totalPages}
        </span>
        <Button variant="outline" size="sm" disabled={!meta.hasNext} onClick={() => onPageChange(meta.page + 1)}>
          Next
          <ChevronRight className="h-3.5 w-3.5" />
        </Button>
      </div>
    </nav>
  );
};
