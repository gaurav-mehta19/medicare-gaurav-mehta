export type Role = 'ADMIN' | 'DOCTOR' | 'PATIENT' | 'PHARMACIST';
export type Gender = 'MALE' | 'FEMALE' | 'OTHER';
export type AppointmentStatus = 'CONFIRMED' | 'COMPLETED' | 'CANCELLED' | 'NO_SHOW';
export type OrderStatus = 'PENDING' | 'DELIVERED' | 'CANCELLED';
export type LabBookingStatus = 'BOOKED' | 'SAMPLE_COLLECTED' | 'REPORT_READY';
export type StockStatus = 'IN_STOCK' | 'LOW_STOCK' | 'OUT_OF_STOCK';
export type DayKey = 'sun' | 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat';
export type ActiveFilter = 'active' | 'inactive' | 'all';

export type PageMeta = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrevious: boolean;
};

export type Paginated<T> = { items: T[]; meta: PageMeta };
export type ApiResult<T> = { data: T; message?: string };
export type ListParams = { page?: number; limit?: number; search?: string };

export type SessionUser = {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  role: Role;
  doctorId: number | null;
  patientId: number | null;
};

export type TimeWindow = { start: string; end: string };
export type Timings = { slotMinutes: number; days: Record<DayKey, TimeWindow[]> };
export type NextSlot = { date: string; time: string } | null;

export type Specialization = { id: number; name: string; department: string; symptoms: string[]; doctorCount: number };

export type Doctor = {
  id: number;
  userId: number;
  name: string;
  email: string;
  phone: string | null;
  specialization: string;
  department: string;
  qualifications: string;
  experienceYears: number;
  consultationFee: number;
  rating: number;
  ratingCount: number;
  bio: string;
  timings: Timings;
  weeklyOff: DayKey[];
  isAvailable: boolean;
  isActive: boolean;
  joinedAt: string;
  nextAvailableSlot: NextSlot;
};

export type SlotStatus = 'AVAILABLE' | 'BOOKED' | 'PAST';
export type Slot = { time: string; status: SlotStatus };
export type DaySlots = {
  doctorId: number;
  date: string;
  slotMinutes: number;
  isWorkingDay: boolean;
  availableCount: number;
  slots: Slot[];
};

export type DayAvailabilityStatus = 'PAST' | 'UNAVAILABLE' | 'OFF' | 'FULL' | 'AVAILABLE';
export type MonthAvailability = {
  doctorId: number;
  month: string;
  today: string;
  lastBookableDate: string;
  days: { date: string; status: DayAvailabilityStatus; available: number }[];
};

export type Review = { id: number; rating: number; comment: string; createdAt: string; patientName: string };

export type Appointment = {
  id: number;
  code: string;
  date: string;
  time: string;
  reason: string;
  status: AppointmentStatus;
  consultationFee: number;
  cancelReason: string | null;
  createdAt: string;
  patient: {
    id: number;
    name: string;
    phone: string | null;
    email: string;
    age: number | null;
    gender: Gender | null;
    bloodGroup: string | null;
    allergies: string | null;
  };
  doctor: { id: number; name: string; specialization: string; qualifications: string };
  prescriptionId: number | null;
  review: { id: number; rating: number; comment: string } | null;
};

export type Queue = {
  date: string;
  summary: { total: number; pending: number; completed: number; noShow: number };
  items: Appointment[];
};

export type PrescriptionItem = {
  id: number;
  medicineId: number;
  medicineName: string;
  category: string;
  dose: string;
  frequency: string;
  duration: string;
  quantity: number;
  price: number;
  stock: number;
  isOrderable: boolean;
};

export type Prescription = {
  id: number;
  code: string;
  diagnosis: string;
  notes: string;
  createdAt: string;
  updatedAt: string;
  appointment: { id: number; code: string; date: string; time: string; reason: string };
  doctor: { id: number; name: string; specialization: string; qualifications: string };
  patient: {
    id: number;
    name: string;
    phone: string | null;
    age: number | null;
    gender: Gender | null;
    bloodGroup: string | null;
    allergies: string | null;
  };
  items: PrescriptionItem[];
  labTests: { bookingId: number; labTestId: number; name: string; status: LabBookingStatus }[];
};

export type PrescriptionInput = {
  diagnosis: string;
  notes: string;
  items: { medicineId: number; dose: string; frequency: string; duration: string; quantity: number }[];
  labTestIds: number[];
};

export type Medicine = {
  id: number;
  name: string;
  category: string;
  description: string;
  price: number;
  stock: number;
  expiryDate: string;
  isActive: boolean;
  isExpired: boolean;
  isExpiringSoon: boolean;
  stockStatus: StockStatus;
  isOrderable: boolean;
  updatedAt: string;
};

export type MedicineInput = {
  name: string;
  category: string;
  description: string;
  price: number;
  stock: number;
  expiryDate: string;
};

export type StockAlerts = {
  threshold: number;
  lowStock: Medicine[];
  outOfStock: Medicine[];
  expired: Medicine[];
  expiringSoon: Medicine[];
};

export type OrderItem = {
  id: number;
  medicineId: number;
  name: string;
  category: string;
  quantity: number;
  price: number;
  lineTotal: number;
};

export type Order = {
  id: number;
  code: string;
  status: OrderStatus;
  totalAmount: number;
  prescriptionId: number | null;
  createdAt: string;
  updatedAt: string;
  patient: { id: number; name: string; phone: string | null; address: string | null };
  items: OrderItem[];
};

export type LabTest = {
  id: number;
  name: string;
  description: string;
  price: number;
  turnaroundHours: number;
  isActive: boolean;
};

export type LabBooking = {
  id: number;
  code: string;
  status: LabBookingStatus;
  bookingDate: string;
  price: number;
  resultSummary: string | null;
  reportUrl: string | null;
  hasUploadedReport: boolean;
  prescriptionId: number | null;
  createdAt: string;
  updatedAt: string;
  test: LabTest;
  patient: { id: number; name: string; phone: string | null; age: number | null; gender: Gender | null };
  orderedBy: { id: number; name: string } | null;
};

export type PatientHealth = {
  age: number | null;
  gender: Gender | null;
  bloodGroup: string | null;
  address: string | null;
  allergies: string | null;
  emergencyContact: string | null;
};

export type Patient = PatientHealth & {
  id: number;
  userId: number;
  name: string;
  email: string;
  phone: string | null;
  isActive: boolean;
  joinedAt: string;
  stats: { appointments: number; prescriptions: number; orders: number; labBookings: number };
};

export type Profile = {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  role: Role;
  joinedAt: string;
  patient: (PatientHealth & { id: number }) | null;
  doctor: {
    id: number;
    specialization: string;
    department: string;
    qualifications: string;
    experienceYears: number;
    consultationFee: number;
    rating: number;
    ratingCount: number;
    bio: string;
    timings: Timings;
    weeklyOff: DayKey[];
    isAvailable: boolean;
  } | null;
};

export type NotificationType = 'APPOINTMENT' | 'PRESCRIPTION' | 'ORDER' | 'LAB' | 'SYSTEM';
export type AppNotification = {
  id: number;
  type: NotificationType;
  title: string;
  message: string;
  link: string | null;
  isRead: boolean;
  createdAt: string;
};
export type NotificationFeed = { items: AppNotification[]; unreadCount: number };

export type TrendPoint = { date: string; label: string; total: number; completed: number; cancelled: number };
export type RevenuePoint = { date: string; label: string; consultations: number; pharmacy: number; total: number };
export type Revenue = { consultations: number; pharmacy: number; total: number };

export type AdminDashboard = {
  today: string;
  kpis: {
    totalPatients: number;
    newPatientsThisWeek: number;
    totalDoctors: number;
    activeDoctors: number;
    departments: number;
    totalAppointments: number;
    todayAppointments: number;
    todayCompleted: number;
    todayPending: number;
    pendingOrders: number;
    lowStockCount: number;
    revenue: Revenue;
    revenueThisMonth: Revenue;
  };
  appointmentsLast7Days: TrendPoint[];
  revenueLast7Days: RevenuePoint[];
  patientsByDepartment: { department: string; patients: number }[];
  latestAppointments: Appointment[];
  lowStockMedicines: { id: number; name: string; category: string; stock: number }[];
  recentRegistrations: { id: number; name: string; email: string; phone: string | null; isActive: boolean; createdAt: string }[];
};

export type PatientDashboard = {
  today: string;
  kpis: {
    upcomingAppointments: number;
    activePrescriptions: number;
    labReportsReady: number;
    labInProgress: number;
    medicineSpendThisMonth: number;
    unreadNotifications: number;
  };
  nextAppointment: Appointment | null;
  recentVisits: Appointment[];
};

export type DoctorDashboard = {
  today: string;
  kpis: {
    todayTotal: number;
    todayPending: number;
    todayCompleted: number;
    todayNoShow: number;
    upcomingNext7Days: number;
    totalPatients: number;
    prescriptionsWritten: number;
    rating: number;
    ratingCount: number;
    consultationFee: number;
    earningsThisMonth: number;
  };
  queue: Appointment[];
  appointmentsLast7Days: TrendPoint[];
};

export type PharmacyDashboard = {
  today: string;
  kpis: {
    activeMedicines: number;
    lowStock: number;
    outOfStock: number;
    expired: number;
    expiringSoon: number;
    pendingOrders: number;
    deliveredToday: number;
    salesToday: number;
    salesThisMonth: number;
  };
  alerts: StockAlerts;
  pendingOrders: Order[];
  topSelling: { id: number; name: string; units: number; revenue: number }[];
};

export type ReportType = 'appointments' | 'patients' | 'doctors' | 'orders' | 'medicines';
