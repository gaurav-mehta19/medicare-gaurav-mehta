import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { api, app, as } from './helpers';

describe('authentication and role based access', () => {
  it('rejects protected routes without a token with 401', async () => {
    const response = await request(app).get(api('/appointments'));
    expect(response.status).toBe(401);
    expect(response.body).toMatchObject({ success: false, status: 401, code: 'UNAUTHORIZED' });
    expect(response.body.timestamp).toBeTruthy();
  });

  it('rejects a tampered token with 401', async () => {
    const response = await request(app).get(api('/appointments')).set('Authorization', 'Bearer not-a-real-token');
    expect(response.status).toBe(401);
  });

  it('rejects the wrong role with 403', async () => {
    const patient = await as('patient');
    const pharmacist = await as('pharmacist');
    expect((await patient.get('/dashboard/admin')).status).toBe(403);
    expect((await patient.get('/patients')).status).toBe(403);
    expect((await pharmacist.get('/appointments')).status).toBe(403);
    expect((await pharmacist.get('/doctors')).status).toBe(403);
  });

  it('returns a JWT carrying id, email and role on login', async () => {
    const response = await request(app).post(api('/auth/login')).send({ email: 'PRIYA@medicare.in', password: 'patient123' });
    expect(response.status).toBe(200);
    expect(response.body.data.user).toMatchObject({ email: 'priya@medicare.in', role: 'PATIENT' });
    const payload = JSON.parse(Buffer.from(response.body.data.accessToken.split('.')[1], 'base64url').toString());
    expect(payload).toMatchObject({ email: 'priya@medicare.in', role: 'PATIENT' });
    expect(payload.id).toEqual(response.body.data.user.id);
    expect(response.headers['set-cookie']?.[0]).toContain('HttpOnly');
  });

  it('rejects wrong credentials with 401', async () => {
    const response = await request(app).post(api('/auth/login')).send({ email: 'priya@medicare.in', password: 'wrong-password' });
    expect(response.status).toBe(401);
    expect(response.body.code).toBe('INVALID_CREDENTIALS');
  });

  it('validates registration input and reports field errors', async () => {
    const response = await request(app).post(api('/auth/register')).send({ name: 'A', email: 'not-an-email', password: '123', phone: '12345' });
    expect(response.status).toBe(400);
    expect(response.body.errors.map((error: { field: string }) => error.field).sort()).toEqual(['email', 'name', 'password', 'phone']);
  });

  it('registers patients only and rejects duplicate emails with 409', async () => {
    const payload = { name: 'Test Patient', email: 'new.patient@example.com', password: 'secret12', phone: '9876543210', role: 'ADMIN' };
    const created = await request(app).post(api('/auth/register')).send(payload);
    expect(created.status).toBe(201);
    expect(created.body.data.user.role).toBe('PATIENT');

    const duplicate = await request(app).post(api('/auth/register')).send({ ...payload, email: 'New.Patient@example.com' });
    expect(duplicate.status).toBe(409);
  });

  it('rotates refresh tokens and rejects reuse of the old one', async () => {
    const login = await request(app).post(api('/auth/login')).send({ email: 'pharma@medicare.in', password: 'pharma123' });
    const cookie = login.headers['set-cookie'] as unknown as string[];
    const refreshed = await request(app).post(api('/auth/refresh')).set('Cookie', cookie);
    expect(refreshed.status).toBe(200);
    expect(refreshed.body.data.accessToken).toBeTruthy();

    const replayed = await request(app).post(api('/auth/refresh')).set('Cookie', cookie);
    expect(replayed.status).toBe(401);
  });
});
