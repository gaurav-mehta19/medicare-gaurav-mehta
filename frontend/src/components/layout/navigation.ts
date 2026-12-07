import {
  BarChart3,
  CalendarDays,
  ClipboardList,
  FlaskConical,
  LayoutDashboard,
  Package,
  Pill,
  Search,
  ShoppingBag,
  Stethoscope,
  UserRound,
  Users,
  type LucideIcon,
} from 'lucide-react';
import type { Role } from '@/types';

export type NavItem = { to: string; label: string; icon: LucideIcon };

const dashboard: NavItem = { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard };
const profile: NavItem = { to: '/profile', label: 'Profile', icon: UserRound };

export const NAVIGATION: Record<Role, NavItem[]> = {
  PATIENT: [
    dashboard,
    { to: '/appointments', label: 'My Appointments', icon: CalendarDays },
    { to: '/doctors', label: 'Find Doctors', icon: Search },
    { to: '/prescriptions', label: 'Prescriptions', icon: ClipboardList },
    { to: '/lab-tests', label: 'Lab Tests', icon: FlaskConical },
    { to: '/pharmacy', label: 'Pharmacy', icon: Pill },
    { to: '/orders', label: 'My Orders', icon: ShoppingBag },
    profile,
  ],
  DOCTOR: [
    { ...dashboard, label: "Today's Queue" },
    { to: '/appointments', label: 'Appointments', icon: CalendarDays },
    { to: '/prescriptions', label: 'Prescriptions', icon: ClipboardList },
    { to: '/lab-tests', label: 'Lab Orders', icon: FlaskConical },
    profile,
  ],
  PHARMACIST: [
    dashboard,
    { to: '/medicines', label: 'Medicines & Stock', icon: Package },
    { to: '/orders', label: 'Orders', icon: ShoppingBag },
    { to: '/prescriptions', label: 'Prescriptions', icon: ClipboardList },
    profile,
  ],
  ADMIN: [
    { ...dashboard, label: 'Overview' },
    { to: '/admin/doctors', label: 'Doctors', icon: Stethoscope },
    { to: '/admin/patients', label: 'Patients', icon: Users },
    { to: '/appointments', label: 'Appointments', icon: CalendarDays },
    { to: '/prescriptions', label: 'Prescriptions', icon: ClipboardList },
    { to: '/medicines', label: 'Medicines', icon: Package },
    { to: '/orders', label: 'Orders', icon: ShoppingBag },
    { to: '/lab-tests', label: 'Lab Tests', icon: FlaskConical },
    { to: '/reports', label: 'Reports', icon: BarChart3 },
    profile,
  ],
};
