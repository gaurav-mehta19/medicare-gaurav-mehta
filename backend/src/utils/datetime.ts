import { env } from '../config/env';
import { DAY_KEYS, type DayKey } from '../constants';

const zonedFormatter = new Intl.DateTimeFormat('en-CA', {
  timeZone: env.HOSPITAL_TIMEZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hourCycle: 'h23',
});

const zonedParts = (instant: Date) => {
  const parts = Object.fromEntries(zonedFormatter.formatToParts(instant).map((part) => [part.type, part.value]));
  return {
    date: `${parts.year}-${parts.month}-${parts.day}`,
    time: `${parts.hour}:${parts.minute}`,
    seconds: Number(parts.second),
  };
};

export const hospitalNow = () => {
  const { date, time } = zonedParts(new Date());
  return { date, time };
};

export const hospitalToday = () => hospitalNow().date;

export const toDbDate = (date: string) => new Date(`${date}T00:00:00.000Z`);

export const fromDbDate = (value: Date) => value.toISOString().slice(0, 10);

export const toDbTime = (time: string) => new Date(`1970-01-01T${time}:00.000Z`);

export const fromDbTime = (value: Date) => value.toISOString().slice(11, 16);

export const addDays = (date: string, days: number) => {
  const next = toDbDate(date);
  next.setUTCDate(next.getUTCDate() + days);
  return fromDbDate(next);
};

export const dayKeyOf = (date: string): DayKey => DAY_KEYS[toDbDate(date).getUTCDay()] as DayKey;

export const isValidDate = (date: string) => {
  const parsed = toDbDate(date);
  return !Number.isNaN(parsed.getTime()) && fromDbDate(parsed) === date;
};

export const minutesOf = (time: string) => {
  const [hours, minutes] = time.split(':').map(Number) as [number, number];
  return hours * 60 + minutes;
};

export const timeOf = (totalMinutes: number) => {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
};

export const zonedStartOfDay = (date: string) => {
  const utcMidnight = toDbDate(date).getTime();
  const local = zonedParts(new Date(utcMidnight));
  const localAsUtc = new Date(`${local.date}T${local.time}:00.000Z`).getTime() + local.seconds * 1000;
  return new Date(utcMidnight - (localAsUtc - utcMidnight));
};

export const startOfMonth = (date: string) => `${date.slice(0, 7)}-01`;

export const formatDisplayDate = (date: string) =>
  new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(toDbDate(date));

export const formatDisplayTime = (time: string) => {
  const total = minutesOf(time);
  const hours = Math.floor(total / 60);
  const suffix = hours >= 12 ? 'PM' : 'AM';
  const displayHour = hours % 12 === 0 ? 12 : hours % 12;
  return `${String(displayHour).padStart(2, '0')}:${String(total % 60).padStart(2, '0')} ${suffix}`;
};
