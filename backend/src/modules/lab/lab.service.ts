import { createReadStream, existsSync } from 'node:fs';
import path from 'node:path';
import { LabBookingStatus, NotificationType, Role, type LabTest, type Prisma } from '@prisma/client';
import type { Response } from 'express';
import { prisma } from '../../config/prisma';
import { API_PREFIX, MAX_BOOKING_ADVANCE_DAYS, REPORT_UPLOAD_DIR } from '../../constants';
import { requireDoctorId, requirePatientId } from '../../middleware/auth';
import type { AuthUser } from '../../types/auth';
import { ApiError } from '../../utils/ApiError';
import { labBookingCode } from '../../utils/codes';
import { addDays, formatDisplayDate, fromDbDate, hospitalToday, toDbDate } from '../../utils/datetime';
import { contains, toPageMeta, toSkipTake } from '../../utils/pagination';
import { closePdf, openPdf, PDF_MARGIN, pdfFacts, pdfSection } from '../../utils/pdf';
import { notify } from '../notifications/notifications.service';
import type {
  CreateLabBookingInput,
  CreateLabTestInput,
  LabBookingListQuery,
  LabStatusInput,
  LabTestListQuery,
  UpdateLabTestInput,
} from './lab.schema';

const toLabTestDto = (test: LabTest) => ({
  id: test.id,
  name: test.name,
  description: test.description,
  price: Number(test.price),
  turnaroundHours: test.turnaroundHours,
  isActive: test.isActive,
});

export const listLabTests = async (query: LabTestListQuery, user: AuthUser) => {
  const status = user.role === Role.ADMIN ? query.status : 'active';
  const filters: Prisma.LabTestWhereInput[] = [];
  if (status !== 'all') filters.push({ isActive: status === 'active' });
  if (query.search) filters.push({ OR: [{ name: contains(query.search) }, { description: contains(query.search) }] });

  const where = { AND: filters };
  const [total, tests] = await Promise.all([
    prisma.labTest.count({ where }),
    prisma.labTest.findMany({ where, orderBy: { name: 'asc' }, ...toSkipTake(query) }),
  ]);
  return { items: tests.map(toLabTestDto), meta: toPageMeta(total, query) };
};

const assertTestNameAvailable = async (name: string, excludeId?: number) => {
  const duplicate = await prisma.labTest.findFirst({
    where: { name: { equals: name, mode: 'insensitive' }, ...(excludeId ? { id: { not: excludeId } } : {}) },
    select: { id: true },
  });
  if (duplicate) throw ApiError.conflict('A lab test with this name already exists', 'LAB_TEST_EXISTS');
};

export const createLabTest = async (input: CreateLabTestInput) => {
  await assertTestNameAvailable(input.name);
  return toLabTestDto(await prisma.labTest.create({ data: input }));
};

export const updateLabTest = async (id: number, input: UpdateLabTestInput) => {
  const existing = await prisma.labTest.findUnique({ where: { id }, select: { id: true } });
  if (!existing) throw ApiError.notFound('Lab test');
  if (input.name) await assertTestNameAvailable(input.name, id);
  return toLabTestDto(await prisma.labTest.update({ where: { id }, data: input }));
};

const bookingInclude = {
  labTest: true,
  patient: { select: { id: true, age: true, gender: true, userId: true, user: { select: { name: true, phone: true } } } },
  doctor: { select: { id: true, user: { select: { name: true } } } },
} satisfies Prisma.LabBookingInclude;

type BookingRecord = Prisma.LabBookingGetPayload<{ include: typeof bookingInclude }>;

const toBookingDto = (booking: BookingRecord) => ({
  id: booking.id,
  code: labBookingCode(booking.id),
  status: booking.status,
  bookingDate: fromDbDate(booking.bookingDate),
  price: Number(booking.price),
  resultSummary: booking.resultSummary,
  reportUrl: booking.reportUrl,
  hasUploadedReport: Boolean(booking.reportFile),
  prescriptionId: booking.prescriptionId,
  createdAt: booking.createdAt,
  updatedAt: booking.updatedAt,
  test: toLabTestDto(booking.labTest),
  patient: {
    id: booking.patient.id,
    name: booking.patient.user.name,
    phone: booking.patient.user.phone,
    age: booking.patient.age,
    gender: booking.patient.gender,
  },
  orderedBy: booking.doctor ? { id: booking.doctor.id, name: booking.doctor.user.name } : null,
});

const scopeFor = (user: AuthUser): Prisma.LabBookingWhereInput => {
  if (user.role === Role.PATIENT) return { patientId: requirePatientId(user) };
  if (user.role === Role.DOCTOR) return { orderedByDoctor: requireDoctorId(user) };
  if (user.role === Role.ADMIN) return {};
  throw ApiError.forbidden();
};

export const listLabBookings = async (query: LabBookingListQuery, user: AuthUser) => {
  const filters: Prisma.LabBookingWhereInput[] = [scopeFor(user)];
  if (query.status) filters.push({ status: query.status });
  if (query.search) {
    const term = contains(query.search);
    const numericId = Number(query.search.replace(/\D/g, ''));
    filters.push({
      OR: [
        { labTest: { name: term } },
        { patient: { user: { name: term } } },
        ...(numericId > 0 ? [{ id: numericId }] : []),
      ],
    });
  }

  const where = { AND: filters };
  const [total, bookings] = await Promise.all([
    prisma.labBooking.count({ where }),
    prisma.labBooking.findMany({ where, include: bookingInclude, orderBy: { createdAt: 'desc' }, ...toSkipTake(query) }),
  ]);
  return { items: bookings.map(toBookingDto), meta: toPageMeta(total, query) };
};

const resolveBookingPatient = async (input: CreateLabBookingInput, user: AuthUser) => {
  if (user.role === Role.PATIENT) return { patientId: requirePatientId(user), orderedByDoctor: null };
  if (!input.patientId) throw ApiError.validation([{ field: 'patientId', message: 'Select a patient for this lab test' }]);

  const patient = await prisma.patient.findUnique({ where: { id: input.patientId }, select: { id: true } });
  if (!patient) throw ApiError.notFound('Patient');
  if (user.role !== Role.DOCTOR) return { patientId: patient.id, orderedByDoctor: null };

  const doctorId = requireDoctorId(user);
  const treats = await prisma.appointment.findFirst({ where: { doctorId, patientId: patient.id }, select: { id: true } });
  if (!treats) throw ApiError.forbidden('You can only order lab tests for your own patients');
  return { patientId: patient.id, orderedByDoctor: doctorId };
};

export const createLabBooking = async (input: CreateLabBookingInput, user: AuthUser) => {
  const today = hospitalToday();
  if (input.bookingDate < today) {
    throw ApiError.validation([{ field: 'bookingDate', message: 'Sample collection date cannot be in the past' }]);
  }
  if (input.bookingDate > addDays(today, MAX_BOOKING_ADVANCE_DAYS)) {
    throw ApiError.validation([
      { field: 'bookingDate', message: `Lab tests can be booked up to ${MAX_BOOKING_ADVANCE_DAYS} days in advance` },
    ]);
  }

  const test = await prisma.labTest.findUnique({ where: { id: input.labTestId } });
  if (!test || !test.isActive) throw ApiError.notFound('Lab test');
  const { patientId, orderedByDoctor } = await resolveBookingPatient(input, user);

  const booking = await prisma.$transaction(async (tx) => {
    const created = await tx.labBooking.create({
      data: { patientId, orderedByDoctor, labTestId: test.id, bookingDate: toDbDate(input.bookingDate), price: test.price },
      include: bookingInclude,
    });
    await notify(tx, {
      userId: created.patient.userId,
      type: NotificationType.LAB,
      title: 'Lab test booked',
      message: `${test.name} is booked for ${formatDisplayDate(input.bookingDate)}.`,
      link: '/lab-tests',
    });
    return created;
  });
  return toBookingDto(booking);
};

const NEXT_STATUS: Record<LabBookingStatus, LabBookingStatus | null> = {
  BOOKED: LabBookingStatus.SAMPLE_COLLECTED,
  SAMPLE_COLLECTED: LabBookingStatus.REPORT_READY,
  REPORT_READY: null,
};

export const updateLabBookingStatus = async (id: number, input: LabStatusInput, reportFile: string | undefined) => {
  const booking = await prisma.labBooking.findUnique({ where: { id }, include: bookingInclude });
  if (!booking) throw ApiError.notFound('Lab booking');

  const expected = NEXT_STATUS[booking.status];
  if (expected !== input.status) {
    const hint = expected ? `The next step is ${expected.replace('_', ' ').toLowerCase()}.` : 'The report is already ready.';
    throw ApiError.badRequest(`Lab status must move forward one step at a time. ${hint}`, 'INVALID_STATUS_FLOW');
  }
  if (reportFile && input.status !== LabBookingStatus.REPORT_READY) {
    throw ApiError.badRequest('A report can only be attached when marking the report as ready', 'REPORT_TOO_EARLY');
  }

  const isReady = input.status === LabBookingStatus.REPORT_READY;
  const updated = await prisma.$transaction(async (tx) => {
    const { count } = await tx.labBooking.updateMany({
      where: { id, status: booking.status },
      data: {
        status: input.status,
        resultSummary: input.resultSummary ?? booking.resultSummary,
        reportUrl: isReady ? `${API_PREFIX}/lab-bookings/${id}/report` : null,
        reportFile: isReady ? (reportFile ?? null) : null,
      },
    });
    if (count === 0) throw ApiError.conflict('This booking was just updated, please refresh', 'STALE_BOOKING');

    await notify(tx, {
      userId: booking.patient.userId,
      type: NotificationType.LAB,
      title: isReady ? 'Lab report ready' : 'Sample collected',
      message: isReady
        ? `Your ${booking.labTest.name} report is ready to download.`
        : `Your sample for ${booking.labTest.name} has been collected.`,
      link: '/lab-tests',
    });
    return tx.labBooking.findUniqueOrThrow({ where: { id }, include: bookingInclude });
  });
  return toBookingDto(updated);
};

export const streamLabReport = async (id: number, user: AuthUser, res: Response) => {
  const booking = await prisma.labBooking.findUnique({ where: { id }, include: bookingInclude });
  if (!booking) throw ApiError.notFound('Lab booking');

  const blockedPatient = user.role === Role.PATIENT && booking.patientId !== user.patientId;
  const blockedDoctor = user.role === Role.DOCTOR && booking.orderedByDoctor !== user.doctorId;
  if (blockedPatient || blockedDoctor || user.role === Role.PHARMACIST) {
    throw ApiError.forbidden('You do not have access to this report');
  }
  if (booking.status !== LabBookingStatus.REPORT_READY) {
    throw ApiError.badRequest('The report is not ready yet', 'REPORT_NOT_READY');
  }

  const code = labBookingCode(booking.id);
  const uploaded = booking.reportFile ? path.resolve(REPORT_UPLOAD_DIR, path.basename(booking.reportFile)) : null;
  if (uploaded && existsSync(uploaded)) {
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${code}-report.pdf"`);
    createReadStream(uploaded).pipe(res);
    return;
  }

  const doc = openPdf(res, `${code}-report.pdf`, 'Lab Report', code);
  const columnWidth = (doc.page.width - PDF_MARGIN * 2) / 2;
  const top = doc.y;
  const patientLine = [booking.patient.age ? `${booking.patient.age} yrs` : '', booking.patient.gender ?? ''].filter(Boolean).join(' / ');
  const leftEnd = pdfFacts(
    doc,
    'Patient',
    [
      ['Name', booking.patient.user.name],
      ['Age / Sex', patientLine],
      ['Phone', booking.patient.user.phone ?? ''],
    ],
    PDF_MARGIN,
    top,
    columnWidth - 12,
  );
  const rightEnd = pdfFacts(
    doc,
    'Test',
    [
      ['Test', booking.labTest.name],
      ['Collected', formatDisplayDate(fromDbDate(booking.bookingDate))],
      ['Referred by', booking.doctor?.user.name ?? 'Self'],
      ['Reported', formatDisplayDate(hospitalToday())],
    ],
    PDF_MARGIN + columnWidth,
    top,
    columnWidth,
  );
  doc.y = Math.max(leftEnd, rightEnd);
  pdfSection(doc, 'About this test', booking.labTest.description);
  pdfSection(doc, 'Result summary', booking.resultSummary ?? 'All measured parameters are within the normal reference range.');
  closePdf(doc, 'System generated report from MediCare Diagnostics. Please consult your doctor to interpret the results.');
};
