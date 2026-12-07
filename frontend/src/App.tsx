import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router';
import { AppLayout } from '@/components/layout/AppLayout';
import { PageLoader } from '@/components/ui';
import { GuestOnly, RequireAuth, RequireRole } from '@/routes/guards';

const LoginPage = lazy(() => import('@/features/auth/LoginPage'));
const RegisterPage = lazy(() => import('@/features/auth/RegisterPage'));
const NotFoundPage = lazy(() => import('@/features/auth/NotFoundPage'));
const DashboardPage = lazy(() => import('@/features/dashboard/DashboardPage'));
const DoctorsPage = lazy(() => import('@/features/doctors/DoctorsPage'));
const DoctorProfilePage = lazy(() => import('@/features/doctors/DoctorProfilePage'));
const BookAppointmentPage = lazy(() => import('@/features/appointments/BookAppointmentPage'));
const AppointmentsPage = lazy(() => import('@/features/appointments/AppointmentsPage'));
const PrescriptionEditorPage = lazy(() => import('@/features/prescriptions/PrescriptionEditorPage'));
const PrescriptionsPage = lazy(() => import('@/features/prescriptions/PrescriptionsPage'));
const PharmacyPage = lazy(() => import('@/features/pharmacy/PharmacyPage'));
const OrdersPage = lazy(() => import('@/features/pharmacy/OrdersPage'));
const MedicinesPage = lazy(() => import('@/features/pharmacy/MedicinesPage'));
const LabPage = lazy(() => import('@/features/lab/LabPage'));
const ManageDoctorsPage = lazy(() => import('@/features/admin/ManageDoctorsPage'));
const ManagePatientsPage = lazy(() => import('@/features/admin/ManagePatientsPage'));
const ReportsPage = lazy(() => import('@/features/admin/ReportsPage'));
const ProfilePage = lazy(() => import('@/features/profile/ProfilePage'));

export const App = () => (
  <Suspense fallback={<PageLoader />}>
    <Routes>
      <Route element={<GuestOnly />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>

      <Route element={<RequireAuth />}>
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/prescriptions" element={<PrescriptionsPage />} />

          <Route element={<RequireRole roles={['PATIENT', 'ADMIN']} />}>
            <Route path="/doctors" element={<DoctorsPage />} />
            <Route path="/doctors/:doctorId" element={<DoctorProfilePage />} />
            <Route path="/doctors/:doctorId/book" element={<BookAppointmentPage />} />
          </Route>

          <Route element={<RequireRole roles={['PATIENT', 'DOCTOR', 'ADMIN']} />}>
            <Route path="/appointments" element={<AppointmentsPage />} />
            <Route path="/lab-tests" element={<LabPage />} />
          </Route>

          <Route element={<RequireRole roles={['DOCTOR', 'ADMIN']} />}>
            <Route path="/appointments/:appointmentId/prescription" element={<PrescriptionEditorPage />} />
          </Route>

          <Route element={<RequireRole roles={['PATIENT']} />}>
            <Route path="/pharmacy" element={<PharmacyPage />} />
          </Route>

          <Route element={<RequireRole roles={['PATIENT', 'PHARMACIST', 'ADMIN']} />}>
            <Route path="/orders" element={<OrdersPage />} />
          </Route>

          <Route element={<RequireRole roles={['PHARMACIST', 'ADMIN']} />}>
            <Route path="/medicines" element={<MedicinesPage />} />
          </Route>

          <Route element={<RequireRole roles={['ADMIN']} />}>
            <Route path="/admin/doctors" element={<ManageDoctorsPage />} />
            <Route path="/admin/patients" element={<ManagePatientsPage />} />
            <Route path="/reports" element={<ReportsPage />} />
          </Route>
        </Route>
      </Route>

      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  </Suspense>
);
