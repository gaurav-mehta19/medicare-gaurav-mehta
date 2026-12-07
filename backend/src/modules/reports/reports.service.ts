import { z } from 'zod';
import { prisma } from '../../config/prisma';
import { appointmentCode, orderCode } from '../../utils/codes';
import { toCsv } from '../../utils/csv';
import { fromDbDate, fromDbTime, hospitalToday, toDbDate, zonedStartOfDay, addDays } from '../../utils/datetime';
import { dateSchema } from '../../utils/schemas';

export const exportQuerySchema = z
  .object({
    type: z.enum(['appointments', 'patients', 'doctors', 'orders', 'medicines'], {
      error: 'Report type must be one of appointments, patients, doctors, orders or medicines',
    }),
    from: dateSchema.optional(),
    to: dateSchema.optional(),
  })
  .refine((query) => !query.from || !query.to || query.from <= query.to, {
    message: 'From date cannot be after to date',
    path: ['from'],
  });

type ExportQuery = z.infer<typeof exportQuerySchema>;
type Report = { headers: string[]; rows: (string | number | boolean | null)[][] };

const createdBetween = ({ from, to }: ExportQuery) => ({
  ...(from ? { gte: zonedStartOfDay(from) } : {}),
  ...(to ? { lt: zonedStartOfDay(addDays(to, 1)) } : {}),
});

const builders: Record<ExportQuery['type'], (query: ExportQuery) => Promise<Report>> = {
  appointments: async ({ from, to }) => {
    const appointments = await prisma.appointment.findMany({
      where: { appointmentDate: { ...(from ? { gte: toDbDate(from) } : {}), ...(to ? { lte: toDbDate(to) } : {}) } },
      orderBy: [{ appointmentDate: 'desc' }, { slotTime: 'desc' }],
      include: {
        patient: { select: { user: { select: { name: true, phone: true } } } },
        doctor: { select: { specialization: true, user: { select: { name: true } } } },
      },
    });
    return {
      headers: ['Appointment ID', 'Date', 'Time', 'Patient', 'Patient Phone', 'Doctor', 'Specialization', 'Reason', 'Status', 'Fee'],
      rows: appointments.map((appointment) => [
        appointmentCode(appointment.id),
        fromDbDate(appointment.appointmentDate),
        fromDbTime(appointment.slotTime),
        appointment.patient.user.name,
        appointment.patient.user.phone,
        appointment.doctor.user.name,
        appointment.doctor.specialization,
        appointment.reason,
        appointment.status,
        Number(appointment.consultationFee),
      ]),
    };
  },
  patients: async (query) => {
    const patients = await prisma.patient.findMany({
      where: { user: { createdAt: createdBetween(query) } },
      orderBy: { user: { createdAt: 'desc' } },
      include: { user: true, _count: { select: { appointments: true } } },
    });
    return {
      headers: ['Patient ID', 'Name', 'Email', 'Phone', 'Age', 'Gender', 'Blood Group', 'Appointments', 'Active', 'Registered On'],
      rows: patients.map((patient) => [
        patient.id,
        patient.user.name,
        patient.user.email,
        patient.user.phone,
        patient.age,
        patient.gender,
        patient.bloodGroup,
        patient._count.appointments,
        patient.user.isActive,
        patient.user.createdAt.toISOString(),
      ]),
    };
  },
  doctors: async () => {
    const doctors = await prisma.doctor.findMany({
      orderBy: { user: { name: 'asc' } },
      include: { user: true, _count: { select: { appointments: true } } },
    });
    return {
      headers: ['Doctor ID', 'Name', 'Email', 'Specialization', 'Experience (yrs)', 'Fee', 'Rating', 'Appointments', 'Active'],
      rows: doctors.map((doctor) => [
        doctor.id,
        doctor.user.name,
        doctor.user.email,
        doctor.specialization,
        doctor.experienceYears,
        Number(doctor.consultationFee),
        Number(doctor.rating),
        doctor._count.appointments,
        doctor.isAvailable && doctor.user.isActive,
      ]),
    };
  },
  orders: async (query) => {
    const orders = await prisma.order.findMany({
      where: { createdAt: createdBetween(query) },
      orderBy: { createdAt: 'desc' },
      include: { patient: { select: { user: { select: { name: true } } } }, items: { include: { medicine: { select: { name: true } } } } },
    });
    return {
      headers: ['Order ID', 'Placed At', 'Patient', 'Items', 'Units', 'Total', 'Status'],
      rows: orders.map((order) => [
        orderCode(order.id),
        order.createdAt.toISOString(),
        order.patient.user.name,
        order.items.map((item) => `${item.medicine.name} x${item.quantity}`).join('; '),
        order.items.reduce((sum, item) => sum + item.quantity, 0),
        Number(order.totalAmount),
        order.status,
      ]),
    };
  },
  medicines: async () => {
    const medicines = await prisma.medicine.findMany({ orderBy: { name: 'asc' } });
    const today = hospitalToday();
    return {
      headers: ['Medicine ID', 'Name', 'Category', 'Price', 'Stock', 'Expiry Date', 'Expired', 'Active'],
      rows: medicines.map((medicine) => [
        medicine.id,
        medicine.name,
        medicine.category,
        Number(medicine.price),
        medicine.stock,
        fromDbDate(medicine.expiryDate),
        fromDbDate(medicine.expiryDate) < today,
        medicine.isActive,
      ]),
    };
  },
};

export const buildExport = async (query: ExportQuery) => {
  const report = await builders[query.type](query);
  return {
    filename: `medicare-${query.type}-${hospitalToday()}.csv`,
    content: `﻿${toCsv(report.headers, report.rows)}`,
    rowCount: report.rows.length,
  };
};
