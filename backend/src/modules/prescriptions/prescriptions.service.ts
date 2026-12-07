import { AppointmentStatus, NotificationType, Role, type Prisma } from '@prisma/client';
import type { Response } from 'express';
import { prisma } from '../../config/prisma';
import { requireDoctorId, requirePatientId } from '../../middleware/auth';
import type { AuthUser } from '../../types/auth';
import { ApiError } from '../../utils/ApiError';
import { appointmentCode, prescriptionCode } from '../../utils/codes';
import { formatDisplayDate, fromDbDate, fromDbTime, hospitalToday, toDbDate } from '../../utils/datetime';
import { contains, toPageMeta, toSkipTake } from '../../utils/pagination';
import { closePdf, openPdf, PDF_MARGIN, pdfFacts, pdfSection, pdfTable } from '../../utils/pdf';
import { isExpired } from '../medicines/medicines.service';
import { notify } from '../notifications/notifications.service';
import type { CreatePrescriptionInput, PrescriptionListQuery, UpdatePrescriptionInput } from './prescriptions.schema';

const prescriptionInclude = {
  appointment: { select: { id: true, appointmentDate: true, slotTime: true, reason: true } },
  doctor: { select: { id: true, specialization: true, qualifications: true, user: { select: { name: true } } } },
  patient: {
    select: { id: true, age: true, gender: true, allergies: true, bloodGroup: true, userId: true, user: { select: { name: true, phone: true } } },
  },
  items: { include: { medicine: true }, orderBy: { id: 'asc' } },
  labBookings: { select: { id: true, status: true, labTestId: true, labTest: { select: { name: true } } }, orderBy: { id: 'asc' } },
} satisfies Prisma.PrescriptionInclude;

type PrescriptionRecord = Prisma.PrescriptionGetPayload<{ include: typeof prescriptionInclude }>;

const toPrescriptionDto = (prescription: PrescriptionRecord) => {
  const today = hospitalToday();
  return {
    id: prescription.id,
    code: prescriptionCode(prescription.id),
    diagnosis: prescription.diagnosis,
    notes: prescription.notes,
    createdAt: prescription.createdAt,
    updatedAt: prescription.updatedAt,
    appointment: {
      id: prescription.appointment.id,
      code: appointmentCode(prescription.appointment.id),
      date: fromDbDate(prescription.appointment.appointmentDate),
      time: fromDbTime(prescription.appointment.slotTime),
      reason: prescription.appointment.reason,
    },
    doctor: {
      id: prescription.doctor.id,
      name: prescription.doctor.user.name,
      specialization: prescription.doctor.specialization,
      qualifications: prescription.doctor.qualifications,
    },
    patient: {
      id: prescription.patient.id,
      name: prescription.patient.user.name,
      phone: prescription.patient.user.phone,
      age: prescription.patient.age,
      gender: prescription.patient.gender,
      bloodGroup: prescription.patient.bloodGroup,
      allergies: prescription.patient.allergies,
    },
    items: prescription.items.map((item) => ({
      id: item.id,
      medicineId: item.medicineId,
      medicineName: item.medicine.name,
      category: item.medicine.category,
      dose: item.dose,
      frequency: item.frequency,
      duration: item.duration,
      quantity: item.quantity,
      price: Number(item.medicine.price),
      stock: item.medicine.stock,
      isOrderable: item.medicine.isActive && item.medicine.stock > 0 && !isExpired(item.medicine.expiryDate, today),
    })),
    labTests: prescription.labBookings.map((booking) => ({
      bookingId: booking.id,
      labTestId: booking.labTestId,
      name: booking.labTest.name,
      status: booking.status,
    })),
  };
};

const scopeFor = (user: AuthUser): Prisma.PrescriptionWhereInput => {
  if (user.role === Role.PATIENT) return { patientId: requirePatientId(user) };
  if (user.role === Role.DOCTOR) return { doctorId: requireDoctorId(user) };
  return {};
};

export const listPrescriptions = async (query: PrescriptionListQuery, user: AuthUser) => {
  const filters: Prisma.PrescriptionWhereInput[] = [scopeFor(user)];
  if (query.patientId) filters.push({ patientId: query.patientId });
  if (query.search) {
    const term = contains(query.search);
    filters.push({
      OR: [
        { diagnosis: term },
        { patient: { user: { name: term } } },
        { doctor: { user: { name: term } } },
        { items: { some: { medicine: { name: term } } } },
      ],
    });
  }

  const where = { AND: filters };
  const [total, prescriptions] = await Promise.all([
    prisma.prescription.count({ where }),
    prisma.prescription.findMany({ where, include: prescriptionInclude, orderBy: { createdAt: 'desc' }, ...toSkipTake(query) }),
  ]);
  return { items: prescriptions.map(toPrescriptionDto), meta: toPageMeta(total, query) };
};

const loadAccessible = async (id: number, user: AuthUser) => {
  const prescription = await prisma.prescription.findUnique({ where: { id }, include: prescriptionInclude });
  if (!prescription) throw ApiError.notFound('Prescription');

  const blockedPatient = user.role === Role.PATIENT && prescription.patientId !== user.patientId;
  const blockedDoctor = user.role === Role.DOCTOR && prescription.doctorId !== user.doctorId;
  if (blockedPatient || blockedDoctor) throw ApiError.forbidden('You do not have access to this prescription');
  return prescription;
};

export const getPrescription = async (id: number, user: AuthUser) => toPrescriptionDto(await loadAccessible(id, user));

const assertMedicinesPrescribable = async (medicineIds: number[]) => {
  const medicines = await prisma.medicine.findMany({ where: { id: { in: medicineIds }, isActive: true }, select: { id: true } });
  const known = new Set(medicines.map((medicine) => medicine.id));
  const missingIndex = medicineIds.findIndex((id) => !known.has(id));
  if (missingIndex >= 0) {
    throw ApiError.validation([
      { field: `items.${missingIndex}.medicineId`, message: 'This medicine is not available in the pharmacy catalogue' },
    ]);
  }
};

const bookLabTests = async (
  tx: Prisma.TransactionClient,
  labTestIds: number[],
  context: { prescriptionId: number; patientId: number; doctorId: number },
) => {
  if (labTestIds.length === 0) return;
  const alreadyOrdered = await tx.labBooking.findMany({
    where: { prescriptionId: context.prescriptionId },
    select: { labTestId: true },
  });
  const skip = new Set(alreadyOrdered.map((booking) => booking.labTestId));
  const tests = await tx.labTest.findMany({ where: { id: { in: labTestIds.filter((id) => !skip.has(id)) }, isActive: true } });
  if (tests.length === 0) return;

  await tx.labBooking.createMany({
    data: tests.map((test) => ({
      patientId: context.patientId,
      labTestId: test.id,
      orderedByDoctor: context.doctorId,
      prescriptionId: context.prescriptionId,
      bookingDate: toDbDate(hospitalToday()),
      price: test.price,
    })),
  });
};

export const createPrescription = async (input: CreatePrescriptionInput, user: AuthUser) => {
  const appointment = await prisma.appointment.findUnique({
    where: { id: input.appointmentId },
    select: {
      id: true,
      doctorId: true,
      patientId: true,
      status: true,
      prescription: { select: { id: true } },
      patient: { select: { userId: true } },
      doctor: { select: { user: { select: { name: true } } } },
    },
  });

  if (!appointment) throw ApiError.notFound('Appointment');
  if (user.role === Role.DOCTOR && appointment.doctorId !== requireDoctorId(user)) {
    throw ApiError.forbidden('You can only write prescriptions for your own patients');
  }
  if (appointment.status !== AppointmentStatus.COMPLETED) {
    throw ApiError.badRequest('Mark the visit as completed before writing a prescription', 'VISIT_NOT_COMPLETED');
  }
  if (appointment.prescription) {
    throw ApiError.conflict('A prescription already exists for this visit. Edit it instead.', 'PRESCRIPTION_EXISTS');
  }
  await assertMedicinesPrescribable(input.items.map((item) => item.medicineId));

  const prescription = await prisma.$transaction(async (tx) => {
    const created = await tx.prescription.create({
      data: {
        appointmentId: appointment.id,
        doctorId: appointment.doctorId,
        patientId: appointment.patientId,
        diagnosis: input.diagnosis,
        notes: input.notes,
        items: { create: input.items },
      },
      select: { id: true },
    });
    await bookLabTests(tx, input.labTestIds, {
      prescriptionId: created.id,
      patientId: appointment.patientId,
      doctorId: appointment.doctorId,
    });
    await notify(tx, {
      userId: appointment.patient.userId,
      type: NotificationType.PRESCRIPTION,
      title: 'New prescription',
      message: `${appointment.doctor.user.name} shared ${prescriptionCode(created.id)}. You can order the medicines now.`,
      link: '/prescriptions',
    });
    return tx.prescription.findUniqueOrThrow({ where: { id: created.id }, include: prescriptionInclude });
  });

  return toPrescriptionDto(prescription);
};

export const updatePrescription = async (id: number, input: UpdatePrescriptionInput, user: AuthUser) => {
  const existing = await loadAccessible(id, user);
  const keptMedicineIds = new Set(existing.items.map((item) => item.medicineId));
  await assertMedicinesPrescribable(input.items.map((item) => item.medicineId).filter((medicineId) => !keptMedicineIds.has(medicineId)));

  const prescription = await prisma.$transaction(async (tx) => {
    await tx.prescriptionItem.deleteMany({ where: { prescriptionId: id } });
    await tx.prescription.update({
      where: { id },
      data: { diagnosis: input.diagnosis, notes: input.notes, items: { create: input.items } },
    });
    await bookLabTests(tx, input.labTestIds, {
      prescriptionId: id,
      patientId: existing.patientId,
      doctorId: existing.doctorId,
    });
    return tx.prescription.findUniqueOrThrow({ where: { id }, include: prescriptionInclude });
  });

  return toPrescriptionDto(prescription);
};

export const streamPrescriptionPdf = async (id: number, user: AuthUser, res: Response) => {
  const prescription = toPrescriptionDto(await loadAccessible(id, user));
  const doc = openPdf(res, `${prescription.code}.pdf`, 'Prescription', prescription.code);
  const columnWidth = (doc.page.width - PDF_MARGIN * 2) / 2;
  const top = doc.y;

  const leftEnd = pdfFacts(
    doc,
    'Doctor',
    [
      ['Name', prescription.doctor.name],
      ['Speciality', prescription.doctor.specialization],
      ['Credentials', prescription.doctor.qualifications],
    ],
    PDF_MARGIN,
    top,
    columnWidth - 12,
  );
  const patientLine = [prescription.patient.age ? `${prescription.patient.age} yrs` : '', prescription.patient.gender ?? '']
    .filter(Boolean)
    .join(' / ');
  const rightEnd = pdfFacts(
    doc,
    'Patient',
    [
      ['Name', prescription.patient.name],
      ['Age / Sex', patientLine],
      ['Allergies', prescription.patient.allergies ?? 'None reported'],
      ['Visit', `${formatDisplayDate(prescription.appointment.date)} (${prescription.appointment.code})`],
    ],
    PDF_MARGIN + columnWidth,
    top,
    columnWidth,
  );
  doc.y = Math.max(leftEnd, rightEnd);

  if (prescription.diagnosis) pdfSection(doc, 'Diagnosis', prescription.diagnosis);
  pdfTable(
    doc,
    [
      { label: 'MEDICINE', width: 179 },
      { label: 'DOSE', width: 80 },
      { label: 'FREQUENCY', width: 110 },
      { label: 'DURATION', width: 80 },
      { label: 'QTY', width: 50 },
    ],
    prescription.items.map((item) => [item.medicineName, item.dose, item.frequency, item.duration, String(item.quantity)]),
  );
  if (prescription.notes) pdfSection(doc, 'Advice', prescription.notes);
  if (prescription.labTests.length > 0) {
    pdfSection(doc, 'Lab tests ordered', prescription.labTests.map((test) => test.name).join(', '));
  }

  doc.moveDown(3);
  doc.font('Helvetica-Bold').fontSize(11).fillColor('#0F172A').text(prescription.doctor.name, { align: 'right' });
  doc.font('Helvetica').fontSize(9).fillColor('#64748B').text('Digitally signed via MediCare', { align: 'right' });
  closePdf(doc, 'This is a computer generated prescription issued through MediCare and does not require a physical signature.');
};
