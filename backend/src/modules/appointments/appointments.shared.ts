import { AppointmentStatus, NotificationType, type Prisma } from '@prisma/client';
import { hospitalToday, toDbDate } from '../../utils/datetime';
import { notify } from '../notifications/notifications.service';

export const cancelUpcomingAppointments = async (
  tx: Prisma.TransactionClient,
  scope: { doctorId: number } | { patientId: number },
  reason: string,
) => {
  const upcoming = await tx.appointment.findMany({
    where: { ...scope, status: AppointmentStatus.CONFIRMED, appointmentDate: { gte: toDbDate(hospitalToday()) } },
    select: { id: true, patient: { select: { userId: true } }, doctor: { select: { userId: true } } },
  });
  if (upcoming.length === 0) return 0;

  await tx.appointment.updateMany({
    where: { id: { in: upcoming.map((appointment) => appointment.id) } },
    data: { status: AppointmentStatus.CANCELLED, cancelReason: reason },
  });

  await notify(
    tx,
    upcoming.map((appointment) => ({
      userId: 'doctorId' in scope ? appointment.patient.userId : appointment.doctor.userId,
      type: NotificationType.APPOINTMENT,
      title: 'Appointment cancelled',
      message: reason,
      link: '/appointments',
    })),
  );

  return upcoming.length;
};
