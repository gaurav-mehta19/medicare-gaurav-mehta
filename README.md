# MediCare – Smart Hospital & Pharmacy Management System

A full-stack hospital platform where patients find doctors and book live slots, doctors run their daily queue and write digital prescriptions, pharmacists manage stock and fulfil orders, and admins watch the whole hospital from a live dashboard.

## Live demo

| What | URL |
| --- | --- |
| Web app (Vercel) | https://medicare-gaurav-mehta.vercel.app |
| REST API (Render) | https://medicare-gaurav-mehta.onrender.com/api/v1 |
| Swagger API docs | https://medicare-gaurav-mehta.onrender.com/api/docs |

The database is PostgreSQL on Supabase. The API runs on Render's free tier and sleeps when idle, so the first request after a pause can take up to a minute. Sign in with any of the [demo logins](#demo-logins).

![Admin dashboard](docs/screenshots/admin-dashboard.png)

| Patient booking | Doctor prescription | Pharmacy |
| --- | --- | --- |
| ![Booking](docs/screenshots/patient-doctors-1-book.png) | ![Prescription](docs/screenshots/doctor-prescription.png) | ![Pharmacy](docs/screenshots/patient-pharmacy.png) |

More screens are in [`docs/screenshots`](docs/screenshots).

## Run it with one command

The only requirement is Docker Desktop.

```bash
git clone https://github.com/gaurav-mehta19/medicare-gaurav-mehta.git
cd medicare-gaurav-mehta
docker compose up --build
```

This starts PostgreSQL, applies the migrations, loads the demo data on first start, and serves the app.

| What | URL |
| --- | --- |
| Web app | http://localhost:8080 |
| REST API | http://localhost:4000/api/v1 |
| Swagger API docs | http://localhost:4000/api/docs |
| PostgreSQL | `localhost:5432`, database `medicare`, user `medicare`, password `medicare` |

If a port is already in use, copy `.env.example` to `.env` and change `WEB_PORT`, `API_PORT` or `POSTGRES_PORT`.

## Demo logins

| Role | Email | Password |
| --- | --- | --- |
| Admin | admin@medicare.in | admin123 |
| Doctor | dr.rao@medicare.in | doctor123 |
| Patient | priya@medicare.in | patient123 |
| Pharmacist | pharma@medicare.in | pharma123 |

The login page has a one-click button for each role. The other 11 doctors use `doctor123` and the other 7 patients use `patient123`; their emails are listed on the admin Doctors and Patients pages.

## Tech stack

| Layer | Choice | Why |
| --- | --- | --- |
| Frontend | React 19, Vite 8, TypeScript 7 | Typed components and a fast build |
| Styling | Tailwind CSS 4 | A consistent design system without a heavy component library |
| Server state | TanStack Query 5, axios | Caching, background refresh and automatic invalidation after every mutation |
| Forms | react-hook-form, zod 4 | The same validation rules on the client and the server |
| Charts | Recharts 3 | Bar, donut and line charts fed by live dashboard endpoints |
| Backend | Node.js 24, Express 5, TypeScript | A small layered REST API |
| ORM | Prisma 6 | Typed queries, migrations and transactions |
| Database | PostgreSQL 17 | Partial unique indexes and check constraints guard the critical rules |
| Auth | JWT access token (15 min) and a rotating refresh token in an httpOnly cookie, bcrypt password hashing | Short-lived tokens with revocable sessions |
| Tests | Vitest, Supertest | 26 API tests, including concurrent booking and overselling races |
| Delivery | Docker, Docker Compose, nginx | One command to run everything |

## Features

**Auth and roles**
- Register, login, logout, silent token refresh, change password.
- Four roles with separate menus. Every route is guarded in the UI and enforced again in the API, so a patient calling an admin endpoint gets `403`.

**Patient**
- Search doctors by name, specialization or symptom ("fever" finds a General Physician), filter by experience, rating, fee and availability, sort and paginate.
- Doctor profile with bio, timings and verified reviews.
- Book from a calendar that shows weekly offs, full days and live slots, then get an appointment ID.
- Reschedule, cancel, and rate completed visits.
- View prescriptions, download them as PDF, and send the medicines straight to the cart.
- Order medicines with live stock, book lab tests, track them and download reports.

**Doctor**
- Today's queue in slot order with Complete and No-show actions.
- Prescription editor with medicine search from the pharmacy catalogue, dose, frequency, duration and lab test ordering.
- Manage own profile, fee and consultation timings.

**Pharmacist**
- Medicine catalogue with add, edit, archive and restore.
- Low stock, out of stock and expiry alerts.
- Order queue with deliver and cancel. Cancelling returns the stock.

**Admin**
- Dashboard with KPIs, appointments for the last 7 days, patients by department and revenue trend, all computed from the database.
- Manage doctors (with a timings editor) and patients, including deactivation.
- Lab workflow: Booked, Sample collected, Report ready, with PDF upload.
- CSV exports for appointments, orders, patients, doctors and stock.

**Across the app**
- In-app notifications for bookings, prescriptions, orders and lab reports.
- Loading skeletons, empty states, error states with retry, confirmation dialogs and toast messages on every screen.
- Responsive from mobile to desktop.

## Edge cases handled

| Case | Behaviour |
| --- | --- |
| Two patients book the same slot at the same moment | Exactly one succeeds. The other gets `409 SLOT_TAKEN` with "Slot already booked, please pick another", and the slot list refreshes. Enforced by a partial unique index, not only by an application check. Covered by a concurrency test. |
| A patient books two doctors at the same time | Rejected with `409 PATIENT_BUSY` |
| Booking a past slot, a weekly off, or beyond 60 days | Rejected with a clear message. Past slots are disabled in the calendar. |
| Order quantity higher than stock | The order is rejected with "Only 3 left in stock for Paracetamol 650". Nothing is partially saved. |
| Two orders race for the last units | The decrement is atomic inside a transaction. Stock cannot go negative. Covered by a test. |
| Expired or archived medicine | Cannot be added to an order or a new prescription |
| A medicine is deleted after it was prescribed | Medicines are archived, not deleted, so old prescriptions and orders stay intact |
| Doctor writes a prescription for someone else's visit, or before it is completed | `403` or `400` |
| Second prescription for the same appointment | `409`. The existing prescription is edited instead. |
| A doctor is deactivated with upcoming appointments | Upcoming confirmed appointments are cancelled, patients are notified, sessions are revoked, history is kept |
| A deactivated user tries to log in or use an old token | Rejected |
| Lab status skipping a step or moving backwards | Rejected. Status moves one step forward at a time. |
| Completing a future appointment | Rejected |
| Expired access token | Refreshed once in the background and the request is retried |
| Invalid input | `400` with a message per field, shown under the matching form field |

## API

- Interactive docs: http://localhost:4000/api/docs
- OpenAPI file: [`docs/openapi.json`](docs/openapi.json)
- Postman collection: [`docs/MediCare.postman_collection.json`](docs/MediCare.postman_collection.json). Run **Login** first; it stores the token for every other request.

Every response uses one envelope:

```json
{ "success": true, "message": "Appointment booked successfully", "data": {}, "meta": { "page": 1, "limit": 10, "total": 42 } }
```

```json
{ "success": false, "status": 409, "code": "SLOT_TAKEN", "message": "Slot already booked, please pick another", "errors": [], "requestId": "..." }
```

Status codes used: `200`, `201`, `400` validation, `401` not signed in, `403` wrong role, `404` not found, `409` conflict, `429` rate limited, `500` unexpected.

## Database

- ER diagram: [`docs/ER-diagram.md`](docs/ER-diagram.md)
- Full dump (schema and data): [`database/medicare_dump.sql`](database/medicare_dump.sql)
- Schema only: [`database/schema.sql`](database/schema.sql)
- Data only: [`database/seed.sql`](database/seed.sql)

Restore the dump into PostgreSQL 17 (it was created with `pg_dump` 17; older servers print a harmless warning about `transaction_timeout`):

```bash
createdb medicare
psql -d medicare -f database/medicare_dump.sql
```

Or into the Docker database:

```bash
docker exec -i medicare-db psql -U medicare -d medicare < database/medicare_dump.sql
```

The demo data is generated relative to the day it is seeded, so the dump contains appointments around its creation date. To get a fresh "today's queue", regenerate the data:

```bash
docker exec medicare-api node dist-seed/prisma/seed.js
```

Seed contents: 22 users, 12 doctors across 8 specializations, 8 patients, 22 medicines, 8 lab tests, about 190 appointments, 57 prescriptions, 11 orders, 6 lab bookings and 76 reviews.

## Local development without Docker for the apps

Requirements: Node.js 20 or newer, and Docker for the database only.

```bash
docker compose up -d db

cd backend
cp .env.example .env
npm install
npx prisma generate
npm run db:migrate
npm run db:seed
npm run dev

cd ../frontend
cp .env.example .env
npm install
npm run dev
```

The app runs at http://localhost:5173 and proxies `/api` to the API on port 4000.

| Command | Where | What it does |
| --- | --- | --- |
| `npm test` | backend | Runs the 26 API tests against the `medicare_test` database |
| `npm run typecheck` | backend | Type-checks the API |
| `npm run db:reset` | backend | Drops, migrates and reseeds the database |
| `npm run db:dump` | backend | Regenerates the three SQL files in `database/` |
| `npm run build` | frontend | Type-checks and builds the web app |

## Environment variables

Backend (`backend/.env`):

| Variable | Default | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | local Docker database | PostgreSQL connection string |
| `TEST_DATABASE_URL` | `medicare_test` database | Used only by the test suite |
| `JWT_ACCESS_SECRET` | none | Secret for signing access tokens, at least 16 characters |
| `JWT_ACCESS_EXPIRES_IN` | `15m` | Access token lifetime |
| `REFRESH_TOKEN_TTL_DAYS` | `7` | Refresh token lifetime |
| `CORS_ORIGIN` | `http://localhost:5173` | Allowed web origins, comma separated |
| `HOSPITAL_TIMEZONE` | `Asia/Kolkata` | Timezone used for "today" and slot times |
| `COOKIE_SECURE` | `true` in production | Set to `false` when serving over plain http |
| `PORT` | `4000` | API port |

Frontend (`frontend/.env`): `VITE_API_URL` (default `/api/v1`) and `VITE_PROXY_TARGET` (default `http://localhost:4000`).

### Deployment

- **Backend on Render:** a Docker web service with root directory `backend`, health check path `/api/v1/health`, and the variables above plus `SEED_ON_START=false`.
- **Frontend on Vercel:** root directory `frontend`. [`frontend/vercel.json`](frontend/vercel.json) forwards `/api/*` to the Render service, so the browser talks to one origin and the httpOnly refresh cookie keeps working.
- **Database on Supabase:** use the session pooler connection string (IPv4), because Render cannot reach Supabase's IPv6-only direct host.

### Using a production database

The database is one variable. Point `DATABASE_URL` at the production PostgreSQL instance and the API applies the migrations on start:

```bash
DATABASE_URL="postgresql://user:password@host:5432/medicare?sslmode=require" \
JWT_ACCESS_SECRET="a-long-random-secret" \
CORS_ORIGIN="https://your-domain.com" \
COOKIE_SECURE=true \
SEED_ON_START=false \
docker compose up --build api web
```

`SEED_ON_START=false` keeps demo data out of production. With it left on, the seed only runs when the database has no users.

## Folder structure

```
medicare/
├── docker-compose.yml        one command for db, api and web
├── backend/
│   ├── prisma/               schema, migrations, seed
│   ├── src/
│   │   ├── config/           environment and Prisma client
│   │   ├── http/             request handler wrapper with validation
│   │   ├── middleware/       auth, roles, rate limit, error handler
│   │   ├── modules/          auth, doctors, appointments, prescriptions,
│   │   │                     medicines, orders, lab, patients, dashboard, reports
│   │   ├── utils/            errors, dates, pagination, PDF, CSV
│   │   └── docs/             OpenAPI definition
│   └── tests/                API tests
├── frontend/
│   └── src/
│       ├── api/              typed API client and query keys
│       ├── components/ui/    reusable buttons, fields, tables, modals, states
│       ├── components/       layout, charts, shared form sections
│       ├── context/          auth session and cart
│       ├── features/         one folder per module
│       ├── hooks/            mutations, list state, downloads
│       ├── lib/              http client, formatting, validation
│       └── routes/           role guards
├── database/                 dump, schema, seed and dump script
└── docs/                     ER diagram, OpenAPI, Postman, screenshots
```

## Known limitations

- Payments are simulated. Orders and consultation fees are recorded but no gateway is called.
- Notifications are in-app only. No email or SMS is sent.
- Uploaded lab reports are stored on the API container's disk volume, not in object storage.
- A doctor's timings are a weekly template. There is no holiday calendar for one-off leave on a specific date.
- The dashboard refreshes by polling every 20 to 30 seconds instead of using websockets.
