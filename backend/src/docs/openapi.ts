import { API_PREFIX } from '../constants';

type Method = 'get' | 'post' | 'put' | 'patch' | 'delete';

type Endpoint = {
  method: Method;
  path: string;
  tag: string;
  summary: string;
  roles?: string;
  query?: string[];
  body?: Record<string, unknown>;
  isPublic?: boolean;
  successStatus?: number;
};

const sampleTimings = {
  slotMinutes: 30,
  days: {
    mon: [{ start: '10:00', end: '13:00' }],
    tue: [{ start: '10:00', end: '13:00' }],
    wed: [{ start: '10:00', end: '13:00' }],
    thu: [{ start: '10:00', end: '13:00' }],
    fri: [{ start: '10:00', end: '13:00' }],
    sat: [{ start: '10:00', end: '12:00' }],
    sun: [],
  },
};

const listQuery = ['page', 'limit', 'search'];

const endpoints: Endpoint[] = [
  { method: 'get', path: '/health', tag: 'System', summary: 'Service and database health', isPublic: true },

  { method: 'post', path: '/auth/register', tag: 'Auth', summary: 'Register a patient account', isPublic: true, successStatus: 201, body: { name: 'Riya Sen', email: 'riya@example.com', password: 'secret123', phone: '9876543210' } },
  { method: 'post', path: '/auth/login', tag: 'Auth', summary: 'Sign in and receive a JWT access token', isPublic: true, body: { email: 'priya@medicare.in', password: 'patient123' } },
  { method: 'post', path: '/auth/refresh', tag: 'Auth', summary: 'Rotate the refresh cookie and issue a new access token', isPublic: true },
  { method: 'post', path: '/auth/logout', tag: 'Auth', summary: 'Revoke the refresh token', isPublic: true },
  { method: 'get', path: '/auth/me', tag: 'Auth', summary: 'Current authenticated user' },

  { method: 'get', path: '/profile', tag: 'Profile', summary: 'Own profile with role specific details' },
  { method: 'patch', path: '/profile', tag: 'Profile', summary: 'Update own profile', body: { name: 'Priya Patel', phone: '9876543210', age: 28, bloodGroup: 'B+' } },
  { method: 'post', path: '/profile/change-password', tag: 'Profile', summary: 'Change own password', body: { currentPassword: 'patient123', newPassword: 'patient456' } },

  { method: 'get', path: '/specializations', tag: 'Doctors', summary: 'Specializations with departments, symptom keywords and doctor counts' },
  { method: 'get', path: '/doctors', tag: 'Doctors', summary: 'Search, filter, sort and paginate doctors', roles: 'PATIENT, ADMIN', query: [...listQuery, 'specialization', 'minExperience', 'minRating', 'minFee', 'maxFee', 'availability', 'sort', 'status'] },
  { method: 'post', path: '/doctors', tag: 'Doctors', summary: 'Create a doctor account', roles: 'ADMIN', successStatus: 201, body: { name: 'Dr. Asha Menon', email: 'dr.menon@medicare.in', password: 'doctor123', phone: '9812345678', specialization: 'Cardiologist', qualifications: 'MBBS, MD', experienceYears: 8, consultationFee: 700, bio: 'Interventional cardiologist', timings: sampleTimings } },
  { method: 'get', path: '/doctors/{id}', tag: 'Doctors', summary: 'Doctor profile with next available slot', roles: 'PATIENT, ADMIN' },
  { method: 'patch', path: '/doctors/{id}', tag: 'Doctors', summary: 'Update a doctor', roles: 'ADMIN', body: { consultationFee: 900 } },
  { method: 'patch', path: '/doctors/{id}/status', tag: 'Doctors', summary: 'Activate or deactivate a doctor (cancels upcoming appointments on deactivation)', roles: 'ADMIN', body: { isActive: false } },
  { method: 'get', path: '/doctors/{id}/slots', tag: 'Doctors', summary: 'Live slots for a date', roles: 'PATIENT, ADMIN', query: ['date'] },
  { method: 'get', path: '/doctors/{id}/availability', tag: 'Doctors', summary: 'Per-day availability for a month (calendar)', roles: 'PATIENT, ADMIN', query: ['month'] },
  { method: 'get', path: '/doctors/{id}/reviews', tag: 'Doctors', summary: 'Paginated reviews for a doctor', roles: 'PATIENT, ADMIN', query: ['page', 'limit'] },

  { method: 'get', path: '/patients', tag: 'Patients', summary: 'List patients', roles: 'ADMIN', query: [...listQuery, 'status'] },
  { method: 'post', path: '/patients', tag: 'Patients', summary: 'Create a patient account', roles: 'ADMIN', successStatus: 201, body: { name: 'Karan Joshi', email: 'karan@example.com', password: 'patient123', phone: '9898989898', age: 34, gender: 'MALE' } },
  { method: 'get', path: '/patients/{id}', tag: 'Patients', summary: 'Patient details', roles: 'ADMIN' },
  { method: 'patch', path: '/patients/{id}', tag: 'Patients', summary: 'Update a patient', roles: 'ADMIN', body: { allergies: 'Penicillin' } },
  { method: 'patch', path: '/patients/{id}/status', tag: 'Patients', summary: 'Activate or deactivate a patient', roles: 'ADMIN', body: { isActive: false } },

  { method: 'get', path: '/appointments', tag: 'Appointments', summary: 'List appointments scoped to the caller', roles: 'PATIENT, DOCTOR, ADMIN', query: [...listQuery, 'scope', 'status', 'date', 'from', 'to', 'doctorId', 'patientId'] },
  { method: 'post', path: '/appointments', tag: 'Appointments', summary: 'Book a slot (409 when already booked)', roles: 'PATIENT, ADMIN', successStatus: 201, body: { doctorId: 1, date: '2026-12-10', time: '11:00', reason: 'Chest pain since two days' } },
  { method: 'get', path: '/appointments/queue', tag: 'Appointments', summary: "Doctor's queue for a day in slot order", roles: 'DOCTOR', query: ['date'] },
  { method: 'get', path: '/appointments/{id}', tag: 'Appointments', summary: 'Appointment details', roles: 'PATIENT, DOCTOR, ADMIN' },
  { method: 'patch', path: '/appointments/{id}/cancel', tag: 'Appointments', summary: 'Cancel a confirmed appointment', roles: 'PATIENT, ADMIN', body: { reason: 'Feeling better' } },
  { method: 'patch', path: '/appointments/{id}/reschedule', tag: 'Appointments', summary: 'Move a confirmed appointment to another slot', roles: 'PATIENT, ADMIN', body: { date: '2026-12-11', time: '10:30' } },
  { method: 'patch', path: '/appointments/{id}/status', tag: 'Appointments', summary: 'Mark a visit completed or no-show', roles: 'DOCTOR, ADMIN', body: { status: 'COMPLETED' } },
  { method: 'post', path: '/appointments/{id}/review', tag: 'Appointments', summary: 'Review a completed visit', roles: 'PATIENT', successStatus: 201, body: { rating: 5, comment: 'Very attentive' } },

  { method: 'get', path: '/prescriptions', tag: 'Prescriptions', summary: 'List prescriptions scoped to the caller', query: [...listQuery, 'patientId'] },
  { method: 'post', path: '/prescriptions', tag: 'Prescriptions', summary: 'Write a prescription for a completed visit', roles: 'DOCTOR, ADMIN', successStatus: 201, body: { appointmentId: 1, diagnosis: 'Viral fever', notes: 'Drink warm water', items: [{ medicineId: 1, dose: '1 tab', frequency: 'Twice daily', duration: '3 days', quantity: 6 }], labTestIds: [1] } },
  { method: 'get', path: '/prescriptions/{id}', tag: 'Prescriptions', summary: 'Prescription details' },
  { method: 'put', path: '/prescriptions/{id}', tag: 'Prescriptions', summary: 'Replace prescription contents', roles: 'DOCTOR, ADMIN', body: { diagnosis: 'Viral fever', notes: 'Rest for 3 days', items: [{ medicineId: 1, dose: '1 tab', frequency: 'Thrice daily', duration: '3 days', quantity: 9 }], labTestIds: [] } },
  { method: 'get', path: '/prescriptions/{id}/pdf', tag: 'Prescriptions', summary: 'Download prescription as PDF' },

  { method: 'get', path: '/medicines', tag: 'Pharmacy', summary: 'Search the medicine catalogue', query: [...listQuery, 'category', 'stock', 'status'] },
  { method: 'get', path: '/medicines/categories', tag: 'Pharmacy', summary: 'Medicine categories with counts' },
  { method: 'get', path: '/medicines/alerts', tag: 'Pharmacy', summary: 'Low stock, out of stock, expired and expiring medicines', roles: 'PHARMACIST, ADMIN' },
  { method: 'post', path: '/medicines', tag: 'Pharmacy', summary: 'Add a medicine', roles: 'PHARMACIST, ADMIN', successStatus: 201, body: { name: 'Ibuprofen 400', category: 'Pain Relief', description: 'NSAID', price: 28, stock: 150, expiryDate: '2028-06-30' } },
  { method: 'get', path: '/medicines/{id}', tag: 'Pharmacy', summary: 'Medicine details' },
  { method: 'patch', path: '/medicines/{id}', tag: 'Pharmacy', summary: 'Update a medicine or its stock', roles: 'PHARMACIST, ADMIN', body: { stock: 200 } },
  { method: 'delete', path: '/medicines/{id}', tag: 'Pharmacy', summary: 'Archive a medicine (soft delete)', roles: 'PHARMACIST, ADMIN' },
  { method: 'get', path: '/orders', tag: 'Pharmacy', summary: 'List medicine orders scoped to the caller', roles: 'PATIENT, PHARMACIST, ADMIN', query: [...listQuery, 'status'] },
  { method: 'post', path: '/orders', tag: 'Pharmacy', summary: 'Place an order and decrement stock atomically', roles: 'PATIENT', successStatus: 201, body: { prescriptionId: 1, items: [{ medicineId: 1, quantity: 2 }] } },
  { method: 'get', path: '/orders/{id}', tag: 'Pharmacy', summary: 'Order details', roles: 'PATIENT, PHARMACIST, ADMIN' },
  { method: 'patch', path: '/orders/{id}/status', tag: 'Pharmacy', summary: 'Deliver or cancel a pending order (cancel restores stock)', roles: 'PATIENT (cancel own), PHARMACIST, ADMIN', body: { status: 'DELIVERED' } },

  { method: 'get', path: '/lab-tests', tag: 'Lab', summary: 'Lab test catalogue', query: [...listQuery, 'status'] },
  { method: 'post', path: '/lab-tests', tag: 'Lab', summary: 'Add a lab test', roles: 'ADMIN', successStatus: 201, body: { name: 'Uric Acid', description: 'Serum uric acid', price: 250, turnaroundHours: 12 } },
  { method: 'patch', path: '/lab-tests/{id}', tag: 'Lab', summary: 'Update a lab test', roles: 'ADMIN', body: { price: 300 } },
  { method: 'get', path: '/lab-bookings', tag: 'Lab', summary: 'Lab bookings scoped to the caller', roles: 'PATIENT, DOCTOR, ADMIN', query: [...listQuery, 'status'] },
  { method: 'post', path: '/lab-bookings', tag: 'Lab', summary: 'Book a lab test', roles: 'PATIENT, DOCTOR, ADMIN', successStatus: 201, body: { labTestId: 1, bookingDate: '2026-12-10' } },
  { method: 'patch', path: '/lab-bookings/{id}/status', tag: 'Lab', summary: 'Advance status one step; accepts multipart "report" PDF when marking ready', roles: 'ADMIN', body: { status: 'SAMPLE_COLLECTED' } },
  { method: 'get', path: '/lab-bookings/{id}/report', tag: 'Lab', summary: 'Download the lab report PDF', roles: 'PATIENT, DOCTOR, ADMIN' },

  { method: 'get', path: '/dashboard/patient', tag: 'Dashboards', summary: 'Patient KPIs, next appointment and recent visits', roles: 'PATIENT' },
  { method: 'get', path: '/dashboard/doctor', tag: 'Dashboards', summary: "Doctor KPIs and today's queue", roles: 'DOCTOR' },
  { method: 'get', path: '/dashboard/pharmacy', tag: 'Dashboards', summary: 'Stock alerts, pending orders and sales', roles: 'PHARMACIST, ADMIN' },
  { method: 'get', path: '/dashboard/admin', tag: 'Dashboards', summary: 'Hospital KPIs, charts and latest activity', roles: 'ADMIN' },
  { method: 'get', path: '/reports/export', tag: 'Dashboards', summary: 'Export a CSV report', roles: 'ADMIN', query: ['type', 'from', 'to'] },

  { method: 'get', path: '/notifications', tag: 'Notifications', summary: 'Latest notifications with unread count' },
  { method: 'patch', path: '/notifications/read-all', tag: 'Notifications', summary: 'Mark all notifications as read' },
  { method: 'patch', path: '/notifications/{id}/read', tag: 'Notifications', summary: 'Mark one notification as read' },
];

const errorResponse = (description: string) => ({
  description,
  content: { 'application/json': { schema: { $ref: '#/components/schemas/Error' } } },
});

const toOperation = (endpoint: Endpoint) => {
  const pathParameters = [...endpoint.path.matchAll(/\{(\w+)\}/g)].map((match) => ({
    name: match[1],
    in: 'path',
    required: true,
    schema: { type: 'integer' },
  }));
  const queryParameters = (endpoint.query ?? []).map((name) => ({ name, in: 'query', required: false, schema: { type: 'string' } }));

  return {
    tags: [endpoint.tag],
    summary: endpoint.summary,
    description: endpoint.isPublic ? 'Public endpoint.' : `Allowed roles: ${endpoint.roles ?? 'any authenticated user'}.`,
    security: endpoint.isPublic ? [] : [{ bearerAuth: [] }],
    parameters: [...pathParameters, ...queryParameters],
    ...(endpoint.body
      ? { requestBody: { required: true, content: { 'application/json': { schema: { type: 'object' }, example: endpoint.body } } } }
      : {}),
    responses: {
      [endpoint.successStatus ?? 200]: {
        description: 'Success',
        content: { 'application/json': { schema: { $ref: '#/components/schemas/Success' } } },
      },
      400: errorResponse('Validation or business rule violation'),
      ...(endpoint.isPublic ? {} : { 401: errorResponse('Missing or invalid token'), 403: errorResponse('Role not allowed') }),
      404: errorResponse('Resource not found'),
      409: errorResponse('Conflict such as a double booking or duplicate'),
    },
  };
};

const paths = endpoints.reduce<Record<string, Record<string, unknown>>>((accumulator, endpoint) => {
  accumulator[endpoint.path] = { ...accumulator[endpoint.path], [endpoint.method]: toOperation(endpoint) };
  return accumulator;
}, {});

export const openApiDocument = {
  openapi: '3.0.3',
  info: {
    title: 'MediCare API',
    version: '1.0.0',
    description:
      'REST API for the MediCare Smart Hospital & Pharmacy Management System. Sign in via POST /auth/login, then use the Authorize button with the returned access token.',
  },
  servers: [{ url: API_PREFIX }],
  tags: ['System', 'Auth', 'Profile', 'Doctors', 'Patients', 'Appointments', 'Prescriptions', 'Pharmacy', 'Lab', 'Dashboards', 'Notifications'].map(
    (name) => ({ name }),
  ),
  paths,
  components: {
    securitySchemes: { bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' } },
    schemas: {
      Success: {
        type: 'object',
        properties: {
          success: { type: 'boolean', example: true },
          message: { type: 'string' },
          data: {},
          meta: {
            type: 'object',
            properties: {
              page: { type: 'integer' },
              limit: { type: 'integer' },
              total: { type: 'integer' },
              totalPages: { type: 'integer' },
              hasNext: { type: 'boolean' },
              hasPrevious: { type: 'boolean' },
            },
          },
        },
      },
      Error: {
        type: 'object',
        properties: {
          success: { type: 'boolean', example: false },
          status: { type: 'integer', example: 409 },
          code: { type: 'string', example: 'SLOT_TAKEN' },
          message: { type: 'string', example: 'Slot already booked, please pick another' },
          errors: {
            type: 'array',
            items: { type: 'object', properties: { field: { type: 'string' }, message: { type: 'string' } } },
          },
          timestamp: { type: 'string', format: 'date-time' },
          path: { type: 'string' },
          requestId: { type: 'string' },
        },
      },
    },
  },
};
