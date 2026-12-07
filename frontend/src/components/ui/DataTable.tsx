import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import type { PageMeta } from '@/types';
import { EmptyState, ErrorState, Skeleton } from './Feedback';
import { Pagination } from './Pagination';

export type Column<T> = {
  key: string;
  header: string;
  cell: (row: T) => ReactNode;
  className?: string;
  align?: 'left' | 'right';
  hideBelow?: 'sm' | 'md' | 'lg';
};

type DataTableProps<T> = {
  columns: Column<T>[];
  rows: T[] | undefined;
  rowKey: (row: T) => string | number;
  isLoading: boolean;
  error?: unknown;
  onRetry?: () => void;
  empty: { title: string; description?: string; action?: ReactNode };
  meta?: PageMeta;
  onPageChange?: (page: number) => void;
  onRowClick?: (row: T) => void;
  isRefreshing?: boolean;
};

const hidden = { sm: 'hidden sm:table-cell', md: 'hidden md:table-cell', lg: 'hidden lg:table-cell' };

export const DataTable = <T,>({ columns, rows, rowKey, isLoading, error, onRetry, empty, meta, onPageChange, onRowClick, isRefreshing }: DataTableProps<T>) => {
  if (error) return <ErrorState error={error} onRetry={onRetry} />;
  if (!isLoading && rows?.length === 0) return <EmptyState {...empty} />;

  return (
    <div>
      <div className={cn('overflow-x-auto transition-opacity', isRefreshing && 'opacity-60')}>
        <table className="w-full min-w-max text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-xs font-semibold tracking-wide text-slate-500 uppercase">
              {columns.map((column) => (
                <th key={column.key} scope="col" className={cn('px-5 py-3', column.align === 'right' && 'text-right', column.hideBelow && hidden[column.hideBelow])}>
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {isLoading
              ? Array.from({ length: 6 }, (_, rowIndex) => (
                  <tr key={rowIndex}>
                    {columns.map((column) => (
                      <td key={column.key} className={cn('px-5 py-4', column.hideBelow && hidden[column.hideBelow])}>
                        <Skeleton className="h-4 w-full max-w-32" />
                      </td>
                    ))}
                  </tr>
                ))
              : rows?.map((row) => (
                  <tr
                    key={rowKey(row)}
                    onClick={onRowClick ? () => onRowClick(row) : undefined}
                    className={cn('transition-colors hover:bg-slate-50/80', onRowClick && 'cursor-pointer')}
                  >
                    {columns.map((column) => (
                      <td key={column.key} className={cn('px-5 py-3.5 align-middle text-slate-700', column.align === 'right' && 'text-right', column.hideBelow && hidden[column.hideBelow], column.className)}>
                        {column.cell(row)}
                      </td>
                    ))}
                  </tr>
                ))}
          </tbody>
        </table>
      </div>
      {meta && onPageChange && <Pagination meta={meta} onPageChange={onPageChange} className="border-t border-slate-100 px-5 py-3" />}
    </div>
  );
};
