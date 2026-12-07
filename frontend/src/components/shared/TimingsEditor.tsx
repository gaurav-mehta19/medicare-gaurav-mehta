import { Plus, X } from 'lucide-react';
import { Badge, Button, Select } from '@/components/ui';
import { DAYS } from '@/lib/constants';
import type { DayKey, TimeWindow, Timings } from '@/types';

const SLOT_OPTIONS = [10, 15, 20, 30, 45, 60];
const minutesOf = (time: string) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3, 5));

export const DEFAULT_TIMINGS: Timings = {
  slotMinutes: 30,
  days: {
    mon: [{ start: '09:00', end: '13:00' }],
    tue: [{ start: '09:00', end: '13:00' }],
    wed: [{ start: '09:00', end: '13:00' }],
    thu: [{ start: '09:00', end: '13:00' }],
    fri: [{ start: '09:00', end: '13:00' }],
    sat: [],
    sun: [],
  },
};

export const validateTimings = (timings: Timings) => {
  let workingDays = 0;
  for (const day of DAYS) {
    const sessions = [...timings.days[day.key]].sort((a, b) => minutesOf(a.start) - minutesOf(b.start));
    if (sessions.length > 0) workingDays += 1;
    for (const [index, session] of sessions.entries()) {
      if (!session.start || !session.end) return `${day.label}: enter both a start and an end time`;
      if (minutesOf(session.end) - minutesOf(session.start) < timings.slotMinutes) return `${day.label}: each session must fit at least one ${timings.slotMinutes} minute slot`;
      const previous = sessions[index - 1];
      if (previous && minutesOf(previous.end) > minutesOf(session.start)) return `${day.label}: sessions cannot overlap`;
    }
  }
  return workingDays === 0 ? 'Add consultation hours for at least one day' : null;
};

type TimingsEditorProps = { value: Timings; onChange: (timings: Timings) => void; error?: string | null };

export const TimingsEditor = ({ value, onChange, error }: TimingsEditorProps) => {
  const setDay = (day: DayKey, sessions: TimeWindow[]) => onChange({ ...value, days: { ...value.days, [day]: sessions } });
  const timeClass = 'h-9 rounded-lg border border-slate-300 bg-white px-2 text-sm shadow-sm focus:border-brand-600 focus:ring-2 focus:ring-brand-100 focus:outline-none';

  return (
    <div className="space-y-3">
      <Select label="Slot duration" value={value.slotMinutes} onChange={(event) => onChange({ ...value, slotMinutes: Number(event.target.value) })} wrapperClassName="sm:w-48">
        {SLOT_OPTIONS.map((minutes) => (
          <option key={minutes} value={minutes}>
            {minutes} minutes
          </option>
        ))}
      </Select>
      <ul className="divide-y divide-slate-100 rounded-xl border border-slate-200">
        {DAYS.map((day) => {
          const sessions = value.days[day.key];
          return (
            <li key={day.key} className="flex flex-wrap items-start gap-3 px-3 py-2.5">
              <span className="w-24 pt-1.5 text-sm font-medium text-slate-700">{day.label}</span>
              <div className="flex flex-1 flex-wrap items-center gap-2">
                {sessions.length === 0 && <Badge tone="slate">Weekly off</Badge>}
                {sessions.map((session, index) => (
                  <span key={index} className="inline-flex items-center gap-1.5 rounded-lg bg-slate-50 p-1">
                    <input
                      type="time"
                      aria-label={`${day.label} session ${index + 1} start`}
                      value={session.start}
                      className={timeClass}
                      onChange={(event) => setDay(day.key, sessions.map((item, position) => (position === index ? { ...item, start: event.target.value } : item)))}
                    />
                    <span className="text-xs text-slate-400">to</span>
                    <input
                      type="time"
                      aria-label={`${day.label} session ${index + 1} end`}
                      value={session.end}
                      className={timeClass}
                      onChange={(event) => setDay(day.key, sessions.map((item, position) => (position === index ? { ...item, end: event.target.value } : item)))}
                    />
                    <button type="button" aria-label={`Remove ${day.label} session ${index + 1}`} className="rounded p-1 text-slate-400 hover:bg-red-50 hover:text-red-600" onClick={() => setDay(day.key, sessions.filter((_, position) => position !== index))}>
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </span>
                ))}
                {sessions.length < 3 && (
                  <Button
                    size="sm"
                    variant="ghost"
                    leftIcon={<Plus className="h-3.5 w-3.5" />}
                    onClick={() => setDay(day.key, [...sessions, sessions.length === 0 ? { start: '09:00', end: '13:00' } : { start: '17:00', end: '20:00' }])}
                  >
                    Add session
                  </Button>
                )}
              </div>
            </li>
          );
        })}
      </ul>
      {error && (
        <p role="alert" className="text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
};
