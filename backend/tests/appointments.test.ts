import { describe, expect, it } from 'vitest';
import { as, daysFromToday, findDoctor, firstFreeSlot, today } from './helpers';

describe('doctor search', () => {
  it('finds doctors by symptom, case-insensitively, with pagination meta', async () => {
    const patient = await as('patient');
    const bySymptom = await patient.get('/doctors?search=FEVER');
    expect(bySymptom.status).toBe(200);
    expect(bySymptom.body.data.some((doctor: { specialization: string }) => doctor.specialization === 'General Physician')).toBe(true);

    const firstPage = await patient.get('/doctors?limit=10');
    expect(firstPage.body.data).toHaveLength(10);
    expect(firstPage.body.meta).toMatchObject({ page: 1, limit: 10, total: 12, totalPages: 2, hasNext: true });

    const cheapest = await patient.get('/doctors?sort=fee_asc&limit=3');
    const fees = cheapest.body.data.map((doctor: { consultationFee: number }) => doctor.consultationFee);
    expect(fees).toEqual([...fees].sort((a, b) => a - b));
  });
});

describe('appointment booking rules', () => {
  it('lets only one of two simultaneous bookings win the same slot', async () => {
    const doctor = await findDoctor('Kavya Shah');
    const { date, times } = await firstFreeSlot(doctor.id, 3);
    const [first, second] = await Promise.all([as('otherPatient'), as('thirdPatient')]);
    const body = { doctorId: doctor.id, date, time: times[0], reason: 'Concurrent booking test' };

    const results = await Promise.all([first.post('/appointments', body), second.post('/appointments', body)]);
    expect(results.map((result) => result.status).sort()).toEqual([201, 409]);
    const loser = results.find((result) => result.status === 409)!;
    expect(loser.body.message).toContain('Slot already booked');

    const slots = await first.get(`/doctors/${doctor.id}/slots?date=${date}`);
    expect(slots.body.data.slots.find((slot: { time: string }) => slot.time === times[0]).status).toBe('BOOKED');
  });

  it('blocks a patient from holding two appointments at the same time', async () => {
    const shah = await findDoctor('Kavya Shah');
    const rao = await findDoctor('Ananya Rao');
    const { date, times } = await firstFreeSlot(shah.id, 4);
    const patient = await as('fourthPatient');

    const first = await patient.post('/appointments', { doctorId: shah.id, date, time: times[1], reason: 'First appointment' });
    expect(first.status).toBe(201);
    expect(first.body.data.code).toMatch(/^APT-\d{5}$/);

    const clash = await patient.post('/appointments', { doctorId: rao.id, date, time: times[1], reason: 'Clashing appointment' });
    expect(clash.status).toBe(409);
    expect(clash.body.code).toBe('PATIENT_BUSY');
  });

  it('rejects past dates, weekly offs and times outside consulting hours with 400', async () => {
    const patient = await as('patient');
    const khan = await findDoctor('Vikram Khan');
    const nextSunday = Array.from({ length: 7 }, (_, index) => daysFromToday(index + 1)).find(
      (date) => new Date(`${date}T00:00:00Z`).getUTCDay() === 0,
    )!;

    const past = await patient.post('/appointments', { doctorId: khan.id, date: daysFromToday(-1), time: '10:00', reason: 'Past booking' });
    const weeklyOff = await patient.post('/appointments', { doctorId: khan.id, date: nextSunday, time: '10:00', reason: 'Weekly off booking' });
    const outside = await patient.post('/appointments', { doctorId: khan.id, date: daysFromToday(8) === nextSunday ? daysFromToday(9) : daysFromToday(8), time: '03:00', reason: 'Midnight booking' });

    for (const response of [past, weeklyOff, outside]) {
      expect(response.status).toBe(400);
      expect(response.body.message).toContain('Invalid date/slot');
    }
  });

  it('never lets a patient read or cancel another patient appointment', async () => {
    const owner = await as('patient');
    const intruder = await as('otherPatient');
    const mine = await owner.get('/appointments?scope=upcoming');
    const appointmentId = mine.body.data[0].id;

    expect((await intruder.get(`/appointments/${appointmentId}`)).status).toBe(403);
    expect((await intruder.patch(`/appointments/${appointmentId}/cancel`, {})).status).toBe(403);

    const theirs = await intruder.get('/appointments?limit=100');
    expect(theirs.body.data.every((appointment: { patient: { name: string } }) => appointment.patient.name === 'Aarav Sharma')).toBe(true);
  });

  it('refuses to cancel or reschedule a completed appointment', async () => {
    const patient = await as('patient');
    const completed = await patient.get('/appointments?status=COMPLETED');
    const appointmentId = completed.body.data[0].id;

    const cancel = await patient.patch(`/appointments/${appointmentId}/cancel`, {});
    const reschedule = await patient.patch(`/appointments/${appointmentId}/reschedule`, { date: daysFromToday(3), time: '10:00' });
    expect(cancel.status).toBe(400);
    expect(reschedule.status).toBe(400);
    expect(cancel.body.code).toBe('APPOINTMENT_LOCKED');
  });

  it('reschedules into a free slot and frees the old one', async () => {
    const patient = await as('patient');
    const upcoming = (await patient.get('/appointments?scope=upcoming')).body.data[0];
    const { date, times } = await firstFreeSlot(upcoming.doctor.id, 6);

    const moved = await patient.patch(`/appointments/${upcoming.id}/reschedule`, { date, time: times[2] });
    expect(moved.status).toBe(200);
    expect(moved.body.data).toMatchObject({ date, time: times[2], status: 'CONFIRMED' });

    const oldSlots = await patient.get(`/doctors/${upcoming.doctor.id}/slots?date=${upcoming.date}`);
    expect(oldSlots.body.data.slots.find((slot: { time: string }) => slot.time === upcoming.time).status).not.toBe('BOOKED');
  });

  it('hides a deactivated doctor from search, blocks booking and cancels their upcoming visits', async () => {
    const admin = await as('admin');
    const patient = await as('patient');
    const sheikh = await findDoctor('Imran Sheikh');
    const { date, times } = await firstFreeSlot(sheikh.id, 2);
    const booked = await patient.post('/appointments', { doctorId: sheikh.id, date, time: times[0], reason: 'Knee pain review' });
    expect(booked.status).toBe(201);

    const deactivated = await admin.patch(`/doctors/${sheikh.id}/status`, { isActive: false });
    expect(deactivated.status).toBe(200);
    expect(deactivated.body.data.cancelledAppointments).toBeGreaterThanOrEqual(1);

    const search = await patient.get('/doctors?search=Sheikh');
    expect(search.body.data).toHaveLength(0);
    expect((await patient.get(`/doctors/${sheikh.id}`)).status).toBe(404);

    const attempt = await patient.post('/appointments', { doctorId: sheikh.id, date, time: times[1], reason: 'Booking a deactivated doctor' });
    expect(attempt.status).toBe(400);
    expect(attempt.body.code).toBe('DOCTOR_UNAVAILABLE');

    const cancelled = await patient.get(`/appointments/${booked.body.data.id}`);
    expect(cancelled.body.data.status).toBe('CANCELLED');
  });
});

describe('doctor queue and prescriptions', () => {
  it('shows the doctor only their own queue in slot order', async () => {
    const doctor = await as('doctor');
    const queue = await doctor.get('/appointments/queue');
    expect(queue.status).toBe(200);
    expect(queue.body.data.date).toBe(today);
    const times = queue.body.data.items.map((item: { time: string }) => item.time);
    expect(times).toEqual([...times].sort());
    expect(queue.body.data.items.every((item: { doctor: { name: string } }) => item.doctor.name === 'Dr. Ananya Rao')).toBe(true);
  });

  it('requires a completed visit owned by the doctor before a prescription can be written', async () => {
    const doctor = await as('doctor');
    const otherDoctor = await as('otherDoctor');
    const pending = (await doctor.get('/appointments/queue')).body.data.items.find((item: { status: string }) => item.status === 'CONFIRMED');
    const paracetamol = (await doctor.get('/medicines?search=paracetamol')).body.data[0];
    const body = {
      appointmentId: pending.id,
      diagnosis: 'Stage 1 hypertension',
      notes: 'Reduce salt intake',
      items: [{ medicineId: paracetamol.id, dose: '1 tab', frequency: 'Twice daily', duration: '3 days', quantity: 6 }],
    };

    expect((await doctor.post('/prescriptions', body)).status).toBe(400);
    expect((await otherDoctor.patch(`/appointments/${pending.id}/status`, { status: 'COMPLETED' })).status).toBe(403);
    expect((await doctor.patch(`/appointments/${pending.id}/status`, { status: 'COMPLETED' })).status).toBe(200);
    expect((await otherDoctor.post('/prescriptions', body)).status).toBe(403);

    const created = await doctor.post('/prescriptions', body);
    expect(created.status).toBe(201);
    expect(created.body.data.appointment.id).toBe(pending.id);
    expect((await doctor.post('/prescriptions', body)).status).toBe(409);
    expect((await doctor.post('/prescriptions', { ...body, appointmentId: 999999 })).status).toBe(404);
  });

  it('scopes prescriptions to their owner', async () => {
    const patient = await as('patient');
    const intruder = await as('otherPatient');
    const mine = await patient.get('/prescriptions');
    expect(mine.body.data.length).toBeGreaterThan(0);
    expect(mine.body.data.every((prescription: { patient: { name: string } }) => prescription.patient.name === 'Priya Patel')).toBe(true);

    const prescriptionId = mine.body.data[0].id;
    expect((await intruder.get(`/prescriptions/${prescriptionId}`)).status).toBe(403);
    expect((await intruder.get(`/prescriptions/${prescriptionId}/pdf`)).status).toBe(403);

    const pdf = await patient.get(`/prescriptions/${prescriptionId}/pdf`);
    expect(pdf.status).toBe(200);
    expect(pdf.headers['content-type']).toContain('application/pdf');
  });
});
