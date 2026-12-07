import { describe, expect, it } from 'vitest';
import { as, daysFromToday, findMedicine } from './helpers';

describe('pharmacy stock rules', () => {
  it('rejects out-of-stock, insufficient and expired medicines with clear messages', async () => {
    const patient = await as('patient');
    const outOfStock = await findMedicine('Azithromycin');
    const lowStock = await findMedicine('Cetirizine');
    const expired = await findMedicine('Cough Syrup');

    const none = await patient.post('/orders', { items: [{ medicineId: outOfStock.id, quantity: 1 }] });
    expect(none.status).toBe(400);
    expect(none.body.message).toBe('Azithromycin 250 is out of stock');

    const tooMany = await patient.post('/orders', { items: [{ medicineId: lowStock.id, quantity: lowStock.stock + 2 }] });
    expect(tooMany.status).toBe(400);
    expect(tooMany.body.message).toBe(`Only ${lowStock.stock} left in stock for Cetirizine 10mg`);

    const stale = await patient.post('/orders', { items: [{ medicineId: expired.id, quantity: 1 }] });
    expect(stale.status).toBe(400);
    expect(stale.body.code).toBe('MEDICINE_EXPIRED');

    expect((await findMedicine('Cetirizine')).stock).toBe(lowStock.stock);
  });

  it('decrements stock on order and restores it on cancellation', async () => {
    const patient = await as('patient');
    const before = await findMedicine('Paracetamol');

    const order = await patient.post('/orders', { items: [{ medicineId: before.id, quantity: 3 }] });
    expect(order.status).toBe(201);
    expect(order.body.data.status).toBe('PENDING');
    expect((await findMedicine('Paracetamol')).stock).toBe(before.stock - 3);

    const cancelled = await patient.patch(`/orders/${order.body.data.id}/status`, { status: 'CANCELLED' });
    expect(cancelled.status).toBe(200);
    expect((await findMedicine('Paracetamol')).stock).toBe(before.stock);
  });

  it('never oversells when several patients order the last units at once', async () => {
    const medicine = await findMedicine('Pantoprazole');
    expect(medicine.stock).toBe(5);
    const buyers = await Promise.all([as('patient'), as('otherPatient'), as('thirdPatient'), as('fourthPatient')]);

    const results = await Promise.all(buyers.map((buyer) => buyer.post('/orders', { items: [{ medicineId: medicine.id, quantity: 2 }] })));
    const statuses = results.map((result) => result.status);
    expect(statuses.filter((status) => status === 201)).toHaveLength(2);
    expect(statuses.filter((status) => status === 400)).toHaveLength(2);
    expect((await findMedicine('Pantoprazole')).stock).toBe(1);
  });

  it('lets only pharmacy staff fulfil orders and keeps patients in their own lane', async () => {
    const patient = await as('patient');
    const intruder = await as('otherPatient');
    const pharmacist = await as('pharmacist');
    const paracetamol = await findMedicine('Paracetamol');
    const order = await patient.post('/orders', { items: [{ medicineId: paracetamol.id, quantity: 1 }] });
    const orderId = order.body.data.id;

    expect((await intruder.get(`/orders/${orderId}`)).status).toBe(403);
    expect((await patient.patch(`/orders/${orderId}/status`, { status: 'DELIVERED' })).status).toBe(403);
    expect((await pharmacist.patch(`/orders/${orderId}/status`, { status: 'DELIVERED' })).status).toBe(200);
    expect((await pharmacist.patch(`/orders/${orderId}/status`, { status: 'CANCELLED' })).status).toBe(400);
  });

  it('soft-deletes medicines so prescriptions keep their history', async () => {
    const pharmacist = await as('pharmacist');
    const patient = await as('patient');
    const created = await pharmacist.post('/medicines', { name: 'Test Lozenge', category: 'Cold & Cough', price: 15, stock: 20, expiryDate: daysFromToday(200) });
    expect(created.status).toBe(201);
    expect((await pharmacist.post('/medicines', { name: 'test lozenge', category: 'Cold & Cough', price: 15, stock: 20, expiryDate: daysFromToday(200) })).status).toBe(409);
    expect((await pharmacist.post('/medicines', { name: 'Bad', category: 'X', price: -5, stock: -1, expiryDate: 'soon' })).status).toBe(400);

    expect((await pharmacist.delete(`/medicines/${created.body.data.id}`)).status).toBe(200);
    expect((await patient.get('/medicines?search=lozenge')).body.data).toHaveLength(0);
    expect((await pharmacist.get('/medicines?status=inactive&search=lozenge')).body.data).toHaveLength(1);
    expect((await patient.post('/medicines', { name: 'Hack', category: 'None', price: 1, stock: 1, expiryDate: daysFromToday(10) })).status).toBe(403);
  });
});

describe('lab tests', () => {
  it('moves bookings forward one step at a time and serves the report only when ready', async () => {
    const patient = await as('patient');
    const admin = await as('admin');
    const test = (await patient.get('/lab-tests?search=thyroid')).body.data[0];

    const booking = await patient.post('/lab-bookings', { labTestId: test.id, bookingDate: daysFromToday(1) });
    expect(booking.status).toBe(201);
    const bookingId = booking.body.data.id;

    expect((await patient.post('/lab-bookings', { labTestId: test.id, bookingDate: daysFromToday(-2) })).status).toBe(400);
    expect((await patient.patch(`/lab-bookings/${bookingId}/status`, { status: 'SAMPLE_COLLECTED' })).status).toBe(403);
    expect((await admin.patch(`/lab-bookings/${bookingId}/status`, { status: 'REPORT_READY' })).status).toBe(400);
    expect((await patient.get(`/lab-bookings/${bookingId}/report`)).status).toBe(400);

    expect((await admin.patch(`/lab-bookings/${bookingId}/status`, { status: 'SAMPLE_COLLECTED' })).status).toBe(200);
    const ready = await admin.patch(`/lab-bookings/${bookingId}/status`, { status: 'REPORT_READY', resultSummary: 'TSH 2.1 mIU/L, within range.' });
    expect(ready.body.data.reportUrl).toContain(`/lab-bookings/${bookingId}/report`);

    const report = await patient.get(`/lab-bookings/${bookingId}/report`);
    expect(report.status).toBe(200);
    expect(report.headers['content-type']).toContain('application/pdf');
    expect((await (await as('otherPatient')).get(`/lab-bookings/${bookingId}/report`)).status).toBe(403);
  });
});

describe('admin dashboard', () => {
  it('serves live counts and chart series from the database', async () => {
    const admin = await as('admin');
    const response = await admin.get('/dashboard/admin');
    expect(response.status).toBe(200);
    const { kpis, appointmentsLast7Days, patientsByDepartment } = response.body.data;
    expect(kpis.totalPatients).toBeGreaterThanOrEqual(8);
    expect(kpis.revenue.total).toBeCloseTo(kpis.revenue.consultations + kpis.revenue.pharmacy, 2);
    expect(appointmentsLast7Days).toHaveLength(7);
    expect(patientsByDepartment.length).toBeGreaterThan(0);

    const csv = await admin.get('/reports/export?type=appointments');
    expect(csv.status).toBe(200);
    expect(csv.headers['content-type']).toContain('text/csv');
    expect(csv.text).toContain('Appointment ID');
  });
});
