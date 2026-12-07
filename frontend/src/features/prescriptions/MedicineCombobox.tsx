import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { Search } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { medicineApi, queryKeys } from '@/api';
import { Badge, Spinner } from '@/components/ui';
import { useDebounce } from '@/hooks/useDebounce';
import { cn } from '@/lib/cn';
import { STOCK_STATUS } from '@/lib/constants';
import type { Medicine } from '@/types';

type MedicineComboboxProps = {
  selectedName: string;
  excludeIds: number[];
  onSelect: (medicine: Medicine) => void;
  error?: string;
};

export const MedicineCombobox = ({ selectedName, excludeIds, onSelect, error }: MedicineComboboxProps) => {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const term = useDebounce(search.trim(), 250);
  const medicines = useQuery({
    queryKey: [...queryKeys.medicines, 'combobox', term],
    queryFn: () => medicineApi.list({ search: term, limit: 8, status: 'active' }),
    enabled: open,
    placeholderData: keepPreviousData,
  });

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open]);

  const options = medicines.data?.items.filter((medicine) => !excludeIds.includes(medicine.id) && !medicine.isExpired) ?? [];

  return (
    <div ref={containerRef} className="relative">
      <div className="relative">
        <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          role="combobox"
          aria-expanded={open}
          aria-label="Search medicine"
          aria-invalid={Boolean(error)}
          value={open ? search : selectedName}
          placeholder="Search medicine master"
          onFocus={() => {
            setSearch('');
            setOpen(true);
          }}
          onChange={(event) => setSearch(event.target.value)}
          onKeyDown={(event) => event.key === 'Escape' && setOpen(false)}
          className={cn(
            'h-10 w-full rounded-lg border bg-white pr-3 pl-9 text-sm shadow-sm focus:ring-2 focus:outline-none',
            error ? 'border-red-400 focus:ring-red-100' : 'border-slate-300 focus:border-brand-600 focus:ring-brand-100',
          )}
        />
      </div>
      {error && <p className="mt-1 text-xs font-medium text-red-600">{error}</p>}
      {open && (
        <ul role="listbox" className="absolute z-20 mt-1 max-h-64 w-full min-w-64 overflow-y-auto rounded-xl border border-slate-200 bg-white py-1 shadow-xl">
          {medicines.isPending && (
            <li className="flex justify-center py-4">
              <Spinner />
            </li>
          )}
          {medicines.isError && <li className="px-3 py-3 text-sm text-red-600">Could not load medicines. Try again.</li>}
          {medicines.data && options.length === 0 && <li className="px-3 py-3 text-sm text-slate-500">No matching medicines in the catalogue</li>}
          {options.map((medicine) => (
            <li key={medicine.id} role="option" aria-selected={false}>
              <button
                type="button"
                className="flex w-full items-center justify-between gap-3 px-3 py-2 text-left text-sm hover:bg-brand-50"
                onClick={() => {
                  onSelect(medicine);
                  setOpen(false);
                }}
              >
                <span className="min-w-0">
                  <span className="block truncate font-semibold text-slate-900">{medicine.name}</span>
                  <span className="block text-xs text-slate-500">{medicine.category}</span>
                </span>
                <Badge tone={STOCK_STATUS[medicine.stockStatus].tone}>{medicine.stock > 0 ? `${medicine.stock} in stock` : 'Out of stock'}</Badge>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
