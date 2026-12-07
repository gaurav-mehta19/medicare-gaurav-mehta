import { Search, Star, X } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { initialsOf } from '@/lib/format';

type SearchInputProps = { value: string; onChange: (value: string) => void; placeholder?: string; className?: string };

export const SearchInput = ({ value, onChange, placeholder = 'Search', className }: SearchInputProps) => (
  <div className={cn('relative w-full sm:max-w-xs', className)}>
    <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden />
    <input
      type="search"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
      aria-label={placeholder}
      className="h-10 w-full rounded-lg border border-slate-300 bg-white pr-9 pl-9 text-sm shadow-sm placeholder:text-slate-400 focus:border-brand-600 focus:ring-2 focus:ring-brand-100 focus:outline-none [&::-webkit-search-cancel-button]:hidden"
    />
    {value && (
      <button type="button" onClick={() => onChange('')} aria-label="Clear search" className="absolute top-1/2 right-2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-slate-600">
        <X className="h-3.5 w-3.5" />
      </button>
    )}
  </div>
);

type TabsProps<T extends string> = { value: T; onChange: (value: T) => void; options: { value: T; label: string; count?: number }[]; className?: string };

export const Tabs = <T extends string>({ value, onChange, options, className }: TabsProps<T>) => (
  <div role="tablist" className={cn('inline-flex max-w-full gap-1 overflow-x-auto rounded-xl bg-slate-100 p-1', className)}>
    {options.map((option) => (
      <button
        key={option.value}
        type="button"
        role="tab"
        aria-selected={value === option.value}
        onClick={() => onChange(option.value)}
        className={cn(
          'rounded-lg px-3.5 py-1.5 text-sm font-medium whitespace-nowrap transition-colors',
          value === option.value ? 'bg-white text-brand-800 shadow-sm' : 'text-slate-600 hover:text-slate-900',
        )}
      >
        {option.label}
        {option.count !== undefined && <span className="ml-1.5 text-xs text-slate-400">{option.count}</span>}
      </button>
    ))}
  </div>
);

type ChipProps = { active: boolean; onClick: () => void; children: ReactNode };

export const Chip = ({ active, onClick, children }: ChipProps) => (
  <button
    type="button"
    aria-pressed={active}
    onClick={onClick}
    className={cn(
      'rounded-full border px-3.5 py-1.5 text-sm font-medium whitespace-nowrap transition-colors',
      active ? 'border-brand-700 bg-brand-700 text-white' : 'border-slate-200 bg-white text-slate-600 hover:border-brand-300 hover:text-brand-800',
    )}
  >
    {children}
  </button>
);

const avatarTones = ['bg-brand-100 text-brand-800', 'bg-blue-100 text-blue-800', 'bg-amber-100 text-amber-800', 'bg-violet-100 text-violet-800', 'bg-rose-100 text-rose-800', 'bg-cyan-100 text-cyan-800'];
const avatarSizes = { sm: 'h-8 w-8 text-xs', md: 'h-10 w-10 text-sm', lg: 'h-14 w-14 text-lg', xl: 'h-20 w-20 text-2xl' };

export const Avatar = ({ name, size = 'md', className }: { name: string; size?: keyof typeof avatarSizes; className?: string }) => {
  const tone = avatarTones[[...name].reduce((sum, character) => sum + character.charCodeAt(0), 0) % avatarTones.length];
  return (
    <span className={cn('inline-flex shrink-0 items-center justify-center rounded-full font-semibold', avatarSizes[size], tone, className)} aria-hidden>
      {initialsOf(name)}
    </span>
  );
};

export const Rating = ({ value, count, className }: { value: number; count?: number; className?: string }) => (
  <span className={cn('inline-flex items-center gap-1 text-sm font-semibold text-slate-700', className)}>
    <Star className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden />
    {count === 0 ? <span className="font-medium text-slate-400">New</span> : value.toFixed(1)}
    {count !== undefined && count > 0 && <span className="font-normal text-slate-400">({count})</span>}
  </span>
);

type StarInputProps = { value: number; onChange: (value: number) => void };

export const StarInput = ({ value, onChange }: StarInputProps) => (
  <div className="flex gap-1" role="radiogroup" aria-label="Rating">
    {[1, 2, 3, 4, 5].map((star) => (
      <button key={star} type="button" role="radio" aria-checked={value === star} aria-label={`${star} star${star > 1 ? 's' : ''}`} onClick={() => onChange(star)} className="rounded p-0.5">
        <Star className={cn('h-8 w-8 transition-colors', star <= value ? 'fill-amber-400 text-amber-400' : 'text-slate-300 hover:text-amber-300')} />
      </button>
    ))}
  </div>
);
