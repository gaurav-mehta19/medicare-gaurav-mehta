import { z } from 'zod';
import { DAY_KEYS, TIME_REGEX, type DayKey } from '../../constants';
import { dayKeyOf, minutesOf, timeOf } from '../../utils/datetime';

const windowSchema = z
  .object({
    start: z.string().regex(TIME_REGEX, 'Start time must be in HH:mm format'),
    end: z.string().regex(TIME_REGEX, 'End time must be in HH:mm format'),
  })
  .refine((window) => minutesOf(window.start) < minutesOf(window.end), 'Start time must be before end time');

const daySchema = z
  .array(windowSchema)
  .max(4, 'A day can have at most 4 sessions')
  .refine((windows) => {
    const sorted = [...windows].sort((a, b) => minutesOf(a.start) - minutesOf(b.start));
    return sorted.every((window, index) => index === 0 || minutesOf(sorted[index - 1]!.end) <= minutesOf(window.start));
  }, 'Sessions on the same day cannot overlap');

export const timingsSchema = z.object({
  slotMinutes: z.coerce.number().int().min(10, 'Slot must be at least 10 minutes').max(120, 'Slot must be at most 120 minutes'),
  days: z.object(Object.fromEntries(DAY_KEYS.map((day) => [day, daySchema])) as Record<DayKey, typeof daySchema>),
});

export type Timings = z.infer<typeof timingsSchema>;

const emptyTimings: Timings = {
  slotMinutes: 30,
  days: { sun: [], mon: [], tue: [], wed: [], thu: [], fri: [], sat: [] },
};

export const parseTimings = (value: unknown): Timings => {
  const parsed = timingsSchema.safeParse(value);
  return parsed.success ? parsed.data : emptyTimings;
};

export const slotsForDate = (timings: Timings, date: string) =>
  timings.days[dayKeyOf(date)].flatMap((window) => {
    const slots: string[] = [];
    for (let cursor = minutesOf(window.start); cursor + timings.slotMinutes <= minutesOf(window.end); cursor += timings.slotMinutes) {
      slots.push(timeOf(cursor));
    }
    return slots;
  });

export const weeklyOffDays = (timings: Timings) => DAY_KEYS.filter((day) => timings.days[day].length === 0);
