import { format, formatDistanceToNowStrict, isToday, isTomorrow, parseISO } from 'date-fns';

const currency = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2, minimumFractionDigits: 0 });
const compact = new Intl.NumberFormat('en-IN', { notation: 'compact', maximumFractionDigits: 1 });

export const formatCurrency = (amount: number) => currency.format(amount);

export const formatCompactCurrency = (amount: number) => `₹${compact.format(amount)}`;

export const formatNumber = (value: number) => new Intl.NumberFormat('en-IN').format(value);

export const formatDate = (date: string, pattern = 'dd MMM yyyy') => format(parseISO(date), pattern);

export const formatDateTime = (instant: string) => format(parseISO(instant), 'dd MMM yyyy, hh:mm a');

export const formatTime = (time: string) => {
  const [hours = 0, minutes = 0] = time.split(':').map(Number);
  const suffix = hours >= 12 ? 'PM' : 'AM';
  const displayHour = hours % 12 === 0 ? 12 : hours % 12;
  return `${String(displayHour).padStart(2, '0')}:${String(minutes).padStart(2, '0')} ${suffix}`;
};

export const formatFriendlyDate = (date: string) => {
  const parsed = parseISO(date);
  if (isToday(parsed)) return 'Today';
  if (isTomorrow(parsed)) return 'Tomorrow';
  return format(parsed, 'EEE, dd MMM');
};

export const formatSlot = (date: string, time: string) => `${formatFriendlyDate(date)}, ${formatTime(time)}`;

export const formatRelative = (instant: string) => `${formatDistanceToNowStrict(parseISO(instant))} ago`;

export const formatTurnaround = (hours: number) => (hours < 24 ? `${hours} hrs` : `${Math.round(hours / 24)} day${hours >= 48 ? 's' : ''}`);

export const initialsOf = (name: string) =>
  name
    .replace(/^Dr\.?\s+/i, '')
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

export const titleCase = (value: string) =>
  value
    .toLowerCase()
    .split('_')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

export const toIsoDate = (date: Date) => format(date, 'yyyy-MM-dd');
