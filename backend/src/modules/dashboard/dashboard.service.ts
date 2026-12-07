import { AppointmentStatus, LabBookingStatus, OrderStatus, Prisma, Role } from '@prisma/client';
import { env } from '../../config/env';
import { prisma } from '../../config/prisma';
import { ACTIVE_PRESCRIPTION_DAYS, LOW_STOCK_THRESHOLD } from '../../constants';
import { requireDoctorId, requirePatientId } from '../../middleware/auth';
import type { AuthUser } from '../../types/auth';
import { addDays, fromDbDate, hospitalToday, startOfMonth, toDbDate, zonedStartOfDay } from '../../utils/datetime';
import { getQueue, listAppointments } from '../appointments/appointments.service';
import { getStockAlerts } from '../medicines/medicines.service';
import { listOrders } from '../orders/orders.service';

const dayLabel = (date: string) =>
  new Intl.DateTimeFormat('en-IN', { weekday: 'short', timeZone: 'UTC' }).format(toDbDate(date));

const lastDays = (today: string, count: number) => Array.from({ length: count }, (_, index) => addDays(today, index - (count - 1)));

const sumOf = (value: Prisma.Decimal | null | undefined) => Number(value ?? 0);

const activeOrders = { status: { not: OrderStatus.CANCELLED } } satisfies Prisma.OrderWhereInput;

const appointmentTrend = async (today: string, scope: Prisma.AppointmentWhereInput = {}) => {
  const days = lastDays(today, 7);
  const groups = await prisma.appointment.groupBy({
    by: ['appointmentDate', 'status'],
    where: { ...scope, appointmentDate: { gte: toDbDate(days[0]!), lte: toDbDate(today) } },
    _count: true,
  });

  return days.map((date) => {
    const ofDay = groups.filter((group) => fromDbDate(group.appointmentDate) === date);
    const countOf = (status: AppointmentStatus) => ofDay.find((group) => group.status === status)?._count ?? 0;
    const cancelled = countOf(AppointmentStatus.CANCELLED);
    return {
      date,
      label: dayLabel(date),
      total: ofDay.reduce((sum, group) => sum + group._count, 0) - cancelled,
      completed: countOf(AppointmentStatus.COMPLETED),
      cancelled,
    };
  });
};

const revenueTrend = async (today: string) => {
  const days = lastDays(today, 7);
  const from = days[0]!;
  const [consultations, orders] = await Promise.all([
    prisma.appointment.groupBy({
      by: ['appointmentDate'],
      where: { status: AppointmentStatus.COMPLETED, appointmentDate: { gte: toDbDate(from), lte: toDbDate(today) } },
      _sum: { consultationFee: true },
    }),
    prisma.$queryRaw<{ day: Date; amount: number }[]>`
      SELECT (created_at AT TIME ZONE ${env.HOSPITAL_TIMEZONE})::date AS day, SUM(total_amount)::float AS amount
      FROM orders
      WHERE status <> 'CANCELLED' AND created_at >= ${zonedStartOfDay(from)}
      GROUP BY day
    `,
  ]);

  return days.map((date) => {
    const consultation = sumOf(consultations.find((row) => fromDbDate(row.appointmentDate) === date)?._sum.consultationFee);
    const pharmacy = orders.find((row) => fromDbDate(row.day) === date)?.amount ?? 0;
    return { date, label: dayLabel(date), consultations: consultation, pharmacy, total: consultation + pharmacy };
  });
};

const revenueSince = async (from?: string) => {
  const [consultations, orders] = await Promise.all([
    prisma.appointment.aggregate({
      where: { status: AppointmentStatus.COMPLETED, ...(from ? { appointmentDate: { gte: toDbDate(from) } } : {}) },
      _sum: { consultationFee: true },
    }),
    prisma.order.aggregate({
      where: { ...activeOrders, ...(from ? { createdAt: { gte: zonedStartOfDay(from) } } : {}) },
      _sum: { totalAmount: true },
    }),
  ]);
  const consultation = sumOf(consultations._sum.consultationFee);
  const pharmacy = sumOf(orders._sum.totalAmount);
  return { consultations: consultation, pharmacy, total: consultation + pharmacy };
};

export const getAdminDashboard = async (user: AuthUser) => {
  const today = hospitalToday();
  const weekAgo = zonedStartOfDay(addDays(today, -6));

  const [
    totalPatients,
    newPatientsThisWeek,
    totalDoctors,
    activeDoctors,
    departments,
    todayByStatus,
    totalAppointments,
    pendingOrders,
    lowStockCount,
    revenueAllTime,
    revenueThisMonth,
    appointmentsLast7Days,
    revenueLast7Days,
    patientsByDepartment,
    latestAppointments,
    lowStockMedicines,
    recentRegistrations,
  ] = await Promise.all([
    prisma.patient.count(),
    prisma.patient.count({ where: { user: { createdAt: { gte: weekAgo } } } }),
    prisma.doctor.count(),
    prisma.doctor.count({ where: { isAvailable: true, user: { isActive: true } } }),
    prisma.specialization.count({ where: { doctors: { some: {} } } }),
    prisma.appointment.groupBy({ by: ['status'], where: { appointmentDate: toDbDate(today) }, _count: true }),
    prisma.appointment.count(),
    prisma.order.count({ where: { status: OrderStatus.PENDING } }),
    prisma.medicine.count({ where: { isActive: true, stock: { lt: LOW_STOCK_THRESHOLD } } }),
    revenueSince(),
    revenueSince(startOfMonth(today)),
    appointmentTrend(today),
    revenueTrend(today),
    prisma.$queryRaw<{ department: string; patients: number }[]>`
      SELECT s.department, COUNT(DISTINCT a.patient_id)::int AS patients
      FROM appointments a
      JOIN doctors d ON d.id = a.doctor_id
      JOIN specializations s ON s.name = d.specialization
      WHERE a.status <> 'CANCELLED'
      GROUP BY s.department
      ORDER BY patients DESC, s.department ASC
    `,
    listAppointments({ page: 1, limit: 6, scope: 'all', from: undefined, to: today }, user),
    prisma.medicine.findMany({
      where: { isActive: true, stock: { lt: LOW_STOCK_THRESHOLD } },
      orderBy: [{ stock: 'asc' }, { name: 'asc' }],
      take: 6,
      select: { id: true, name: true, category: true, stock: true },
    }),
    prisma.user.findMany({
      where: { role: Role.PATIENT },
      orderBy: { createdAt: 'desc' },
      take: 6,
      select: { id: true, name: true, email: true, phone: true, isActive: true, createdAt: true },
    }),
  ]);

  const todayCount = (status: AppointmentStatus) => todayByStatus.find((group) => group.status === status)?._count ?? 0;
  const todayCancelled = todayCount(AppointmentStatus.CANCELLED);

  return {
    today,
    kpis: {
      totalPatients,
      newPatientsThisWeek,
      totalDoctors,
      activeDoctors,
      departments,
      totalAppointments,
      todayAppointments: todayByStatus.reduce((sum, group) => sum + group._count, 0) - todayCancelled,
      todayCompleted: todayCount(AppointmentStatus.COMPLETED),
      todayPending: todayCount(AppointmentStatus.CONFIRMED),
      pendingOrders,
      lowStockCount,
      revenue: revenueAllTime,
      revenueThisMonth,
    },
    appointmentsLast7Days,
    revenueLast7Days,
    patientsByDepartment,
    latestAppointments: latestAppointments.items,
    lowStockMedicines,
    recentRegistrations,
  };
};

export const getPatientDashboard = async (user: AuthUser) => {
  const patientId = requirePatientId(user);
  const today = hospitalToday();
  const upcoming = { patientId, status: AppointmentStatus.CONFIRMED, appointmentDate: { gte: toDbDate(today) } };

  const [upcomingCount, activePrescriptions, labReportsReady, labInProgress, spend, unreadNotifications, next, recent] =
    await Promise.all([
      prisma.appointment.count({ where: upcoming }),
      prisma.prescription.count({
        where: { patientId, createdAt: { gte: zonedStartOfDay(addDays(today, -ACTIVE_PRESCRIPTION_DAYS)) } },
      }),
      prisma.labBooking.count({ where: { patientId, status: LabBookingStatus.REPORT_READY } }),
      prisma.labBooking.count({ where: { patientId, status: { not: LabBookingStatus.REPORT_READY } } }),
      prisma.order.aggregate({
        where: { patientId, ...activeOrders, createdAt: { gte: zonedStartOfDay(startOfMonth(today)) } },
        _sum: { totalAmount: true },
      }),
      prisma.notification.count({ where: { userId: user.id, isRead: false } }),
      listAppointments({ page: 1, limit: 1, scope: 'upcoming' }, user),
      listAppointments({ page: 1, limit: 5, scope: 'past' }, user),
    ]);

  return {
    today,
    kpis: {
      upcomingAppointments: upcomingCount,
      activePrescriptions,
      labReportsReady,
      labInProgress,
      medicineSpendThisMonth: sumOf(spend._sum.totalAmount),
      unreadNotifications,
    },
    nextAppointment: next.items[0] ?? null,
    recentVisits: recent.items,
  };
};

export const getDoctorDashboard = async (user: AuthUser) => {
  const doctorId = requireDoctorId(user);
  const today = hospitalToday();

  const [queue, upcomingWeek, patients, prescriptionsWritten, doctor, earnings, trend] = await Promise.all([
    getQueue(user, today),
    prisma.appointment.count({
      where: {
        doctorId,
        status: AppointmentStatus.CONFIRMED,
        appointmentDate: { gt: toDbDate(today), lte: toDbDate(addDays(today, 7)) },
      },
    }),
    prisma.appointment.groupBy({ by: ['patientId'], where: { doctorId, status: { not: AppointmentStatus.CANCELLED } } }),
    prisma.prescription.count({ where: { doctorId } }),
    prisma.doctor.findUniqueOrThrow({ where: { id: doctorId }, select: { rating: true, ratingCount: true, consultationFee: true } }),
    prisma.appointment.aggregate({
      where: { doctorId, status: AppointmentStatus.COMPLETED, appointmentDate: { gte: toDbDate(startOfMonth(today)) } },
      _sum: { consultationFee: true },
    }),
    appointmentTrend(today, { doctorId }),
  ]);

  return {
    today,
    kpis: {
      todayTotal: queue.summary.total,
      todayPending: queue.summary.pending,
      todayCompleted: queue.summary.completed,
      todayNoShow: queue.summary.noShow,
      upcomingNext7Days: upcomingWeek,
      totalPatients: patients.length,
      prescriptionsWritten,
      rating: Number(doctor.rating),
      ratingCount: doctor.ratingCount,
      consultationFee: Number(doctor.consultationFee),
      earningsThisMonth: sumOf(earnings._sum.consultationFee),
    },
    queue: queue.items,
    appointmentsLast7Days: trend,
  };
};

export const getPharmacyDashboard = async (user: AuthUser) => {
  const today = hospitalToday();
  const startOfToday = zonedStartOfDay(today);

  const [activeMedicines, alerts, pendingOrders, pendingCount, deliveredToday, salesToday, salesThisMonth, topSelling] =
    await Promise.all([
      prisma.medicine.count({ where: { isActive: true } }),
      getStockAlerts(),
      listOrders({ page: 1, limit: 6, status: OrderStatus.PENDING }, user),
      prisma.order.count({ where: { status: OrderStatus.PENDING } }),
      prisma.order.count({ where: { status: OrderStatus.DELIVERED, updatedAt: { gte: startOfToday } } }),
      prisma.order.aggregate({ where: { ...activeOrders, createdAt: { gte: startOfToday } }, _sum: { totalAmount: true } }),
      prisma.order.aggregate({
        where: { ...activeOrders, createdAt: { gte: zonedStartOfDay(startOfMonth(today)) } },
        _sum: { totalAmount: true },
      }),
      prisma.$queryRaw<{ id: number; name: string; units: number; revenue: number }[]>`
        SELECT m.id, m.name, SUM(oi.quantity)::int AS units, SUM(oi.quantity * oi.price)::float AS revenue
        FROM order_items oi
        JOIN orders o ON o.id = oi.order_id
        JOIN medicines m ON m.id = oi.medicine_id
        WHERE o.status <> 'CANCELLED'
        GROUP BY m.id, m.name
        ORDER BY units DESC, m.name ASC
        LIMIT 5
      `,
    ]);

  return {
    today,
    kpis: {
      activeMedicines,
      lowStock: alerts.lowStock.length,
      outOfStock: alerts.outOfStock.length,
      expired: alerts.expired.length,
      expiringSoon: alerts.expiringSoon.length,
      pendingOrders: pendingCount,
      deliveredToday,
      salesToday: sumOf(salesToday._sum.totalAmount),
      salesThisMonth: sumOf(salesThisMonth._sum.totalAmount),
    },
    alerts,
    pendingOrders: pendingOrders.items,
    topSelling,
  };
};
