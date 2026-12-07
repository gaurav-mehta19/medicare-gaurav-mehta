import { Router } from 'express';
import { prisma } from './config/prisma';
import { handle } from './http/handle';
import { appointmentRoutes } from './modules/appointments/appointments.routes';
import { authRoutes } from './modules/auth/auth.routes';
import { dashboardRoutes } from './modules/dashboard/dashboard.routes';
import { doctorRoutes } from './modules/doctors/doctors.routes';
import { labBookingRoutes, labTestRoutes } from './modules/lab/lab.routes';
import { medicineRoutes } from './modules/medicines/medicines.routes';
import { notificationRoutes } from './modules/notifications/notifications.routes';
import { orderRoutes } from './modules/orders/orders.routes';
import { patientRoutes } from './modules/patients/patients.routes';
import { prescriptionRoutes } from './modules/prescriptions/prescriptions.routes';
import { profileRoutes } from './modules/profile/profile.routes';
import { reportRoutes } from './modules/reports/reports.routes';
import { specializationRoutes } from './modules/specializations/specializations.routes';
import { hospitalNow } from './utils/datetime';

export const apiRoutes = Router();

apiRoutes.get(
  '/health',
  handle({}, async () => {
    await prisma.$queryRaw`SELECT 1`;
    return { data: { status: 'ok', database: 'connected', hospitalTime: hospitalNow(), uptimeSeconds: Math.round(process.uptime()) } };
  }),
);

apiRoutes.use('/auth', authRoutes);
apiRoutes.use('/profile', profileRoutes);
apiRoutes.use('/specializations', specializationRoutes);
apiRoutes.use('/doctors', doctorRoutes);
apiRoutes.use('/patients', patientRoutes);
apiRoutes.use('/appointments', appointmentRoutes);
apiRoutes.use('/prescriptions', prescriptionRoutes);
apiRoutes.use('/medicines', medicineRoutes);
apiRoutes.use('/orders', orderRoutes);
apiRoutes.use('/lab-tests', labTestRoutes);
apiRoutes.use('/lab-bookings', labBookingRoutes);
apiRoutes.use('/dashboard', dashboardRoutes);
apiRoutes.use('/reports', reportRoutes);
apiRoutes.use('/notifications', notificationRoutes);
