import { lazy } from 'react';
import { useCurrentUser } from '@/context/AuthContext';
import type { Role } from '@/types';

const dashboards: Record<Role, ReturnType<typeof lazy>> = {
  PATIENT: lazy(() => import('./PatientDashboard')),
  DOCTOR: lazy(() => import('./DoctorDashboard')),
  PHARMACIST: lazy(() => import('./PharmacyDashboard')),
  ADMIN: lazy(() => import('./AdminDashboard')),
};

const DashboardPage = () => {
  const Dashboard = dashboards[useCurrentUser().role];
  return <Dashboard />;
};

export default DashboardPage;
