import { useQuery } from '@tanstack/react-query';
import { addMonths, format, getDay, parseISO } from 'date-fns';
import { CalendarX, ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import { useState } from 'react';
import { doctorApi, queryKeys } from '@/api';
import { Button, EmptyState, ErrorState, Skeleton } from '@/components/ui';
import { cn } from '@/lib/cn';
import { DAYS } from '@/lib/constants';
import { formatDate, formatTime } from '@/lib/format';
import type { DayAvailabilityStatus } from '@/types';

export type SlotSelection = { date: string; time: string | null };

type SlotPickerProps = {
  doctorId: number;
  value: SlotSelection | null;
  onChange: (selection: SlotSelection) => void;
};

const dayStyles: Record<DayAvailabilityStatus, string> = {
  AVAILABLE: 'bg-white text-slate-800 ring-1 ring-slate-200 hover:ring-brand-500 hover:text-brand-800',
  FULL: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200 cursor-not-allowed',
  OFF: 'text-slate-300 line-through cursor-not-allowed',
  PAST: 'text-slate-300 cursor-not-allowed',
  UNAVAILABLE: 'text-slate-300 cursor-not-allowed',
};

const dayTitles: Record<DayAvailabilityStatus, string> = {
  AVAILABLE: 'Slots available',
  FULL: 'Fully booked',
  OFF: 'Doctor is not available',
  PAST: 'Past date',
  UNAVAILABLE: 'Booking not open yet',
};

export const SlotPicker = ({ doctorId, value, onChange }: SlotPickerProps) => {
  const [month, setMonth] = useState(() => (value?.date ?? format(new Date(), 'yyyy-MM-dd')).slice(0, 7));

  const availability = useQuery({
    queryKey: [...queryKeys.doctor(doctorId), 'availability', month],
    queryFn: () => doctorApi.availability(doctorId, month),
    refetchInterval: 30_000,
  });
  const slots = useQuery({
    queryKey: [...queryKeys.doctor(doctorId), 'slots', value?.date],
    queryFn: () => doctorApi.slots(doctorId, value?.date as string),
    enabled: Boolean(value?.date),
    refetchInterval: 15_000,
  });

  const monthStart = parseISO(`${month}-01`);
  const leadingBlanks = (getDay(monthStart) + 6) % 7;
  const canGoBack = availability.data ? month > availability.data.today.slice(0, 7) : false;
  const canGoForward = availability.data ? month < availability.data.lastBookableDate.slice(0, 7) : false;
  const shiftMonth = (delta: number) => setMonth(format(addMonths(monthStart, delta), 'yyyy-MM'));

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-slate-900">{format(monthStart, 'MMMM yyyy')}</h3>
          <div className="flex gap-1">
            <Button variant="outline" size="icon" disabled={!canGoBack} onClick={() => shiftMonth(-1)} aria-label="Previous month">
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" disabled={!canGoForward} onClick={() => shiftMonth(1)} aria-label="Next month">
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-1.5 text-center">
          {DAYS.map((day) => (
            <span key={day.key} className="pb-1 text-[11px] font-semibold tracking-wide text-slate-400 uppercase">
              {day.short.slice(0, 2)}
            </span>
          ))}
          {availability.isPending && Array.from({ length: 35 }, (_, index) => <Skeleton key={index} className="aspect-square rounded-xl" />)}
          {availability.data && (
            <>
              {Array.from({ length: leadingBlanks }, (_, index) => (
                <span key={`blank-${index}`} />
              ))}
              {availability.data.days.map((day) => {
                const isSelected = value?.date === day.date;
                const isToday = day.date === availability.data.today;
                return (
                  <button
                    key={day.date}
                    type="button"
                    disabled={day.status !== 'AVAILABLE'}
                    title={dayTitles[day.status]}
                    aria-label={`${formatDate(day.date, 'EEEE, dd MMMM')}: ${dayTitles[day.status]}`}
                    aria-pressed={isSelected}
                    onClick={() => onChange({ date: day.date, time: null })}
                    className={cn(
                      'relative flex aspect-square items-center justify-center rounded-xl text-sm font-semibold transition-all',
                      isSelected ? 'bg-brand-700 text-white shadow-md ring-0' : dayStyles[day.status],
                    )}
                  >
                    {Number(day.date.slice(8))}
                    {isToday && <span className={cn('absolute bottom-1.5 h-1 w-1 rounded-full', isSelected ? 'bg-white' : 'bg-brand-600')} />}
                  </button>
                );
              })}
            </>
          )}
        </div>
        {availability.isError && <ErrorState error={availability.error} onRetry={() => void availability.refetch()} className="py-6" />}

        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-500">
          <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded bg-brand-700" />Selected</span>
          <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded bg-white ring-1 ring-slate-300" />Available</span>
          <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded bg-amber-100 ring-1 ring-amber-300" />Fully booked</span>
          <span className="flex items-center gap-1.5"><span className="text-slate-300 line-through">12</span>Weekly off</span>
        </div>
      </div>

      <div>
        <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-900">
          <Clock className="h-4 w-4 text-brand-700" />
          {value?.date ? `Available slots on ${formatDate(value.date, 'EEE, dd MMM')}` : 'Available slots'}
        </h3>
        {!value?.date && <EmptyState icon={Clock} title="Pick a date first" description="Live slots for the selected day will appear here." className="rounded-xl border border-dashed border-slate-200 py-10" />}
        {value?.date && slots.isPending && (
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {Array.from({ length: 9 }, (_, index) => (
              <Skeleton key={index} className="h-11" />
            ))}
          </div>
        )}
        {value?.date && slots.isError && <ErrorState error={slots.error} onRetry={() => void slots.refetch()} className="py-6" />}
        {value?.date && slots.data && slots.data.availableCount === 0 && (
          <EmptyState icon={CalendarX} title="No slots left on this day" description="Every slot is booked or has passed. Please pick another date." className="rounded-xl border border-dashed border-slate-200 py-10" />
        )}
        {value?.date && slots.data && slots.data.availableCount > 0 && (
          <>
            <div className="grid max-h-80 grid-cols-2 gap-2 overflow-y-auto pr-1 sm:grid-cols-3">
              {slots.data.slots.map((slot) => {
                const isSelected = value.time === slot.time;
                const disabled = slot.status !== 'AVAILABLE';
                return (
                  <button
                    key={slot.time}
                    type="button"
                    disabled={disabled}
                    aria-pressed={isSelected}
                    onClick={() => onChange({ date: value.date, time: slot.time })}
                    className={cn(
                      'flex h-11 flex-col items-center justify-center rounded-lg border text-sm font-semibold transition-colors',
                      isSelected && 'border-brand-700 bg-brand-700 text-white shadow-sm',
                      !isSelected && !disabled && 'border-brand-200 bg-white text-brand-800 hover:border-brand-600 hover:bg-brand-50',
                      disabled && 'cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400',
                    )}
                  >
                    {formatTime(slot.time)}
                    {disabled && <span className="text-[10px] leading-none font-medium">{slot.status === 'BOOKED' ? 'Booked' : 'Passed'}</span>}
                  </button>
                );
              })}
            </div>
            <p className="mt-3 text-xs text-slate-500">
              {slots.data.availableCount} of {slots.data.slots.length} slots open &middot; {slots.data.slotMinutes} min each &middot; refreshes automatically
            </p>
          </>
        )}
      </div>
    </div>
  );
};
