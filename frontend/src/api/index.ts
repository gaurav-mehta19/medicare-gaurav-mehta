import { http } from '@/lib/http';
import type {
  ActiveFilter,
  AdminDashboard,
  Appointment,
  AppointmentStatus,
  DaySlots,
  Doctor,
  DoctorDashboard,
  LabBooking,
  LabBookingStatus,
  LabTest,
  ListParams,
  Medicine,
  MedicineInput,
  MonthAvailability,
  NotificationFeed,
  Order,
  OrderStatus,
  Patient,
  PatientDashboard,
  PharmacyDashboard,
  Prescription,
  PrescriptionInput,
  Profile,
  Queue,
  ReportType,
  Review,
  SessionUser,
  Specialization,
  StockAlerts,
} from '@/types';

type Session = { accessToken: string; user: SessionUser };

export type DoctorFilters = ListParams & {
  specialization?: string;
  minExperience?: number;
  minRating?: number;
  minFee?: number;
  maxFee?: number;
  availability?: 'today' | 'tomorrow' | '';
  sort?: 'rating' | 'fee_asc' | 'fee_desc' | 'experience' | 'name';
  status?: ActiveFilter;
};

export type AppointmentFilters = ListParams & {
  scope?: 'upcoming' | 'past' | 'all';
  status?: AppointmentStatus | '';
  date?: string;
  doctorId?: number;
  patientId?: number;
};

export type MedicineFilters = ListParams & {
  category?: string;
  stock?: 'in' | 'low' | 'out' | 'expired' | '';
  status?: ActiveFilter;
};

export const authApi = {
  login: (body: { email: string; password: string }) => http.send<Session>('post', '/auth/login', body),
  register: (body: { name: string; email: string; password: string; phone: string }) => http.send<Session>('post', '/auth/register', body),
  logout: () => http.send<null>('post', '/auth/logout'),
  me: () => http.get<SessionUser>('/auth/me'),
};

export const profileApi = {
  get: () => http.get<Profile>('/profile'),
  update: (body: Record<string, unknown>) => http.send<Profile>('patch', '/profile', body),
  changePassword: (body: { currentPassword: string; newPassword: string }) => http.send<null>('post', '/profile/change-password', body),
};

export const doctorApi = {
  specializations: () => http.get<Specialization[]>('/specializations'),
  list: (filters: DoctorFilters) => http.list<Doctor>('/doctors', filters),
  get: (id: number) => http.get<Doctor>(`/doctors/${id}`),
  slots: (id: number, date: string) => http.get<DaySlots>(`/doctors/${id}/slots`, { date }),
  availability: (id: number, month: string) => http.get<MonthAvailability>(`/doctors/${id}/availability`, { month }),
  reviews: (id: number, page: number) => http.list<Review>(`/doctors/${id}/reviews`, { page, limit: 5 }),
  create: (body: Record<string, unknown>) => http.send<Doctor>('post', '/doctors', body),
  update: (id: number, body: Record<string, unknown>) => http.send<Doctor>('patch', `/doctors/${id}`, body),
  setStatus: (id: number, isActive: boolean) => http.send<{ doctor: Doctor; cancelledAppointments: number }>('patch', `/doctors/${id}/status`, { isActive }),
};

export const patientApi = {
  list: (filters: ListParams & { status?: ActiveFilter }) => http.list<Patient>('/patients', filters),
  create: (body: Record<string, unknown>) => http.send<Patient>('post', '/patients', body),
  update: (id: number, body: Record<string, unknown>) => http.send<Patient>('patch', `/patients/${id}`, body),
  setStatus: (id: number, isActive: boolean) => http.send<{ patient: Patient; cancelledAppointments: number }>('patch', `/patients/${id}/status`, { isActive }),
};

export const appointmentApi = {
  list: (filters: AppointmentFilters) => http.list<Appointment>('/appointments', filters),
  get: (id: number) => http.get<Appointment>(`/appointments/${id}`),
  queue: (date?: string) => http.get<Queue>('/appointments/queue', { date }),
  book: (body: { doctorId: number; patientId?: number; date: string; time: string; reason: string }) => http.send<Appointment>('post', '/appointments', body),
  cancel: (id: number, reason?: string) => http.send<Appointment>('patch', `/appointments/${id}/cancel`, { reason }),
  reschedule: (id: number, body: { date: string; time: string }) => http.send<Appointment>('patch', `/appointments/${id}/reschedule`, body),
  setStatus: (id: number, status: 'COMPLETED' | 'NO_SHOW') => http.send<Appointment>('patch', `/appointments/${id}/status`, { status }),
  review: (id: number, body: { rating: number; comment: string }) => http.send<Review>('post', `/appointments/${id}/review`, body),
};

export const prescriptionApi = {
  list: (filters: ListParams) => http.list<Prescription>('/prescriptions', filters),
  get: (id: number) => http.get<Prescription>(`/prescriptions/${id}`),
  create: (body: PrescriptionInput & { appointmentId: number }) => http.send<Prescription>('post', '/prescriptions', body),
  update: (id: number, body: PrescriptionInput) => http.send<Prescription>('put', `/prescriptions/${id}`, body),
  downloadPdf: (id: number, code: string) => http.download(`/prescriptions/${id}/pdf`, `${code}.pdf`),
};

export const medicineApi = {
  list: (filters: MedicineFilters) => http.list<Medicine>('/medicines', filters),
  categories: () => http.get<{ name: string; count: number }[]>('/medicines/categories'),
  alerts: () => http.get<StockAlerts>('/medicines/alerts'),
  create: (body: MedicineInput) => http.send<Medicine>('post', '/medicines', body),
  update: (id: number, body: Partial<MedicineInput> & { isActive?: boolean }) => http.send<Medicine>('patch', `/medicines/${id}`, body),
  archive: (id: number) => http.send<Medicine>('delete', `/medicines/${id}`),
};

export const orderApi = {
  list: (filters: ListParams & { status?: OrderStatus | '' }) => http.list<Order>('/orders', filters),
  create: (body: { prescriptionId?: number; items: { medicineId: number; quantity: number }[] }) => http.send<Order>('post', '/orders', body),
  setStatus: (id: number, status: 'DELIVERED' | 'CANCELLED') => http.send<Order>('patch', `/orders/${id}/status`, { status }),
};

export const labApi = {
  tests: (filters: ListParams & { status?: ActiveFilter }) => http.list<LabTest>('/lab-tests', filters),
  createTest: (body: Record<string, unknown>) => http.send<LabTest>('post', '/lab-tests', body),
  updateTest: (id: number, body: Record<string, unknown>) => http.send<LabTest>('patch', `/lab-tests/${id}`, body),
  bookings: (filters: ListParams & { status?: LabBookingStatus | '' }) => http.list<LabBooking>('/lab-bookings', filters),
  book: (body: { labTestId: number; bookingDate: string; patientId?: number }) => http.send<LabBooking>('post', '/lab-bookings', body),
  advance: (id: number, status: 'SAMPLE_COLLECTED' | 'REPORT_READY', resultSummary?: string, report?: File | null) => {
    const form = new FormData();
    form.append('status', status);
    if (resultSummary) form.append('resultSummary', resultSummary);
    if (report) form.append('report', report);
    return http.send<LabBooking>('patch', `/lab-bookings/${id}/status`, form);
  },
  downloadReport: (id: number, code: string) => http.download(`/lab-bookings/${id}/report`, `${code}-report.pdf`),
};

export const dashboardApi = {
  admin: () => http.get<AdminDashboard>('/dashboard/admin'),
  patient: () => http.get<PatientDashboard>('/dashboard/patient'),
  doctor: () => http.get<DoctorDashboard>('/dashboard/doctor'),
  pharmacy: () => http.get<PharmacyDashboard>('/dashboard/pharmacy'),
  exportReport: (type: ReportType, from?: string, to?: string) => http.download('/reports/export', `medicare-${type}.csv`, { type, from, to }),
};

export const notificationApi = {
  feed: () => http.get<NotificationFeed>('/notifications'),
  markRead: (id: number) => http.send<null>('patch', `/notifications/${id}/read`),
  markAllRead: () => http.send<null>('patch', '/notifications/read-all'),
};

export const queryKeys = {
  profile: ['profile'] as const,
  specializations: ['specializations'] as const,
  doctors: ['doctors'] as const,
  doctor: (id: number) => ['doctors', id] as const,
  patients: ['patients'] as const,
  appointments: ['appointments'] as const,
  prescriptions: ['prescriptions'] as const,
  medicines: ['medicines'] as const,
  orders: ['orders'] as const,
  labTests: ['lab-tests'] as const,
  labBookings: ['lab-bookings'] as const,
  dashboard: ['dashboard'] as const,
  notifications: ['notifications'] as const,
};
