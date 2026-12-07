import request from 'supertest';
import { createApp } from '../src/app';
import { API_PREFIX } from '../src/constants';
import { addDays, hospitalToday } from '../src/utils/datetime';

export const app = createApp();
export const api = (path: string) => `${API_PREFIX}${path}`;

export const accounts = {
  admin: { email: 'admin@medicare.in', password: 'admin123' },
  doctor: { email: 'dr.rao@medicare.in', password: 'doctor123' },
  otherDoctor: { email: 'dr.shah@medicare.in', password: 'doctor123' },
  patient: { email: 'priya@medicare.in', password: 'patient123' },
  otherPatient: { email: 'aarav.sharma@example.com', password: 'patient123' },
  thirdPatient: { email: 'rohan.mehta@example.com', password: 'patient123' },
  fourthPatient: { email: 'sneha.reddy@example.com', password: 'patient123' },
  pharmacist: { email: 'pharma@medicare.in', password: 'pharma123' },
};

const tokens = new Map<string, string>();

export const tokenFor = async (account: keyof typeof accounts) => {
  const cached = tokens.get(account);
  if (cached) return cached;
  const response = await request(app).post(api('/auth/login')).send(accounts[account]);
  if (response.status !== 200) throw new Error(`Login failed for ${account}: ${response.status}`);
  tokens.set(account, response.body.data.accessToken);
  return response.body.data.accessToken as string;
};

export const as = async (account: keyof typeof accounts) => {
  const token = await tokenFor(account);
  const authorize = (call: request.Test) => call.set('Authorization', `Bearer ${token}`);
  return {
    get: (path: string) => authorize(request(app).get(api(path))),
    post: (path: string, body?: object) => authorize(request(app).post(api(path))).send(body),
    patch: (path: string, body?: object) => authorize(request(app).patch(api(path))).send(body),
    put: (path: string, body?: object) => authorize(request(app).put(api(path))).send(body),
    delete: (path: string) => authorize(request(app).delete(api(path))),
  };
};

export const today = hospitalToday();
export const daysFromToday = (days: number) => addDays(today, days);

export const findDoctor = async (name: string) => {
  const patient = await as('patient');
  const response = await patient.get(`/doctors?search=${encodeURIComponent(name)}`);
  return response.body.data[0] as { id: number; name: string };
};

export const firstFreeSlot = async (doctorId: number, fromOffset: number) => {
  const patient = await as('patient');
  for (let offset = fromOffset; offset < fromOffset + 14; offset += 1) {
    const date = daysFromToday(offset);
    const response = await patient.get(`/doctors/${doctorId}/slots?date=${date}`);
    const free = (response.body.data.slots as { time: string; status: string }[]).filter((slot) => slot.status === 'AVAILABLE');
    if (free.length >= 3) return { date, times: free.map((slot) => slot.time) };
  }
  throw new Error('No free slot found for test');
};

export const findMedicine = async (name: string) => {
  const pharmacist = await as('pharmacist');
  const response = await pharmacist.get(`/medicines?status=all&search=${encodeURIComponent(name)}`);
  return response.body.data[0] as { id: number; name: string; stock: number };
};
