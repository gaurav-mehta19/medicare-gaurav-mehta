import type { AppointmentStatus, DayKey, LabBookingStatus, OrderStatus, Role, StockStatus } from '@/types';

export type Tone = 'brand' | 'green' | 'amber' | 'red' | 'blue' | 'slate' | 'violet';

export const PAGE_SIZE = 10;
export const PHONE_PATTERN = /^[6-9]\d{9}$/;
export const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'] as const;
export const GENDERS = ['MALE', 'FEMALE', 'OTHER'] as const;

export const DAYS: { key: DayKey; label: string; short: string }[] = [
  { key: 'mon', label: 'Monday', short: 'Mon' },
  { key: 'tue', label: 'Tuesday', short: 'Tue' },
  { key: 'wed', label: 'Wednesday', short: 'Wed' },
  { key: 'thu', label: 'Thursday', short: 'Thu' },
  { key: 'fri', label: 'Friday', short: 'Fri' },
  { key: 'sat', label: 'Saturday', short: 'Sat' },
  { key: 'sun', label: 'Sunday', short: 'Sun' },
];

export const ROLE_LABELS: Record<Role, string> = {
  PATIENT: 'Patient',
  DOCTOR: 'Doctor',
  PHARMACIST: 'Pharmacist',
  ADMIN: 'Admin',
};

export const APPOINTMENT_STATUS: Record<AppointmentStatus, { label: string; tone: Tone }> = {
  CONFIRMED: { label: 'Confirmed', tone: 'blue' },
  COMPLETED: { label: 'Completed', tone: 'green' },
  CANCELLED: { label: 'Cancelled', tone: 'red' },
  NO_SHOW: { label: 'No-show', tone: 'amber' },
};

export const ORDER_STATUS: Record<OrderStatus, { label: string; tone: Tone }> = {
  PENDING: { label: 'Pending', tone: 'amber' },
  DELIVERED: { label: 'Delivered', tone: 'green' },
  CANCELLED: { label: 'Cancelled', tone: 'red' },
};

export const LAB_STATUS: Record<LabBookingStatus, { label: string; tone: Tone }> = {
  BOOKED: { label: 'Booked', tone: 'blue' },
  SAMPLE_COLLECTED: { label: 'Sample collected', tone: 'amber' },
  REPORT_READY: { label: 'Report ready', tone: 'green' },
};

export const LAB_FLOW: LabBookingStatus[] = ['BOOKED', 'SAMPLE_COLLECTED', 'REPORT_READY'];

export const STOCK_STATUS: Record<StockStatus, { label: string; tone: Tone }> = {
  IN_STOCK: { label: 'In stock', tone: 'green' },
  LOW_STOCK: { label: 'Low stock', tone: 'amber' },
  OUT_OF_STOCK: { label: 'Out of stock', tone: 'red' },
};

export const CHART_COLORS = ['#0f766e', '#3b82f6', '#f59e0b', '#8b5cf6', '#ef4444', '#06b6d4', '#84cc16', '#ec4899'];
