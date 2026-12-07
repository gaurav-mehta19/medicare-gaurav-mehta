--
-- PostgreSQL database dump
--


-- Dumped from database version 17.11
-- Dumped by pg_dump version 17.11

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

ALTER TABLE IF EXISTS ONLY public.reviews DROP CONSTRAINT IF EXISTS reviews_patient_id_fkey;
ALTER TABLE IF EXISTS ONLY public.reviews DROP CONSTRAINT IF EXISTS reviews_doctor_id_fkey;
ALTER TABLE IF EXISTS ONLY public.reviews DROP CONSTRAINT IF EXISTS reviews_appointment_id_fkey;
ALTER TABLE IF EXISTS ONLY public.refresh_tokens DROP CONSTRAINT IF EXISTS refresh_tokens_user_id_fkey;
ALTER TABLE IF EXISTS ONLY public.prescriptions DROP CONSTRAINT IF EXISTS prescriptions_patient_id_fkey;
ALTER TABLE IF EXISTS ONLY public.prescriptions DROP CONSTRAINT IF EXISTS prescriptions_doctor_id_fkey;
ALTER TABLE IF EXISTS ONLY public.prescriptions DROP CONSTRAINT IF EXISTS prescriptions_appointment_id_fkey;
ALTER TABLE IF EXISTS ONLY public.prescription_items DROP CONSTRAINT IF EXISTS prescription_items_prescription_id_fkey;
ALTER TABLE IF EXISTS ONLY public.prescription_items DROP CONSTRAINT IF EXISTS prescription_items_medicine_id_fkey;
ALTER TABLE IF EXISTS ONLY public.patients DROP CONSTRAINT IF EXISTS patients_user_id_fkey;
ALTER TABLE IF EXISTS ONLY public.orders DROP CONSTRAINT IF EXISTS orders_prescription_id_fkey;
ALTER TABLE IF EXISTS ONLY public.orders DROP CONSTRAINT IF EXISTS orders_patient_id_fkey;
ALTER TABLE IF EXISTS ONLY public.order_items DROP CONSTRAINT IF EXISTS order_items_order_id_fkey;
ALTER TABLE IF EXISTS ONLY public.order_items DROP CONSTRAINT IF EXISTS order_items_medicine_id_fkey;
ALTER TABLE IF EXISTS ONLY public.notifications DROP CONSTRAINT IF EXISTS notifications_user_id_fkey;
ALTER TABLE IF EXISTS ONLY public.lab_bookings DROP CONSTRAINT IF EXISTS lab_bookings_prescription_id_fkey;
ALTER TABLE IF EXISTS ONLY public.lab_bookings DROP CONSTRAINT IF EXISTS lab_bookings_patient_id_fkey;
ALTER TABLE IF EXISTS ONLY public.lab_bookings DROP CONSTRAINT IF EXISTS lab_bookings_ordered_by_doctor_id_fkey;
ALTER TABLE IF EXISTS ONLY public.lab_bookings DROP CONSTRAINT IF EXISTS lab_bookings_lab_test_id_fkey;
ALTER TABLE IF EXISTS ONLY public.doctors DROP CONSTRAINT IF EXISTS doctors_user_id_fkey;
ALTER TABLE IF EXISTS ONLY public.doctors DROP CONSTRAINT IF EXISTS doctors_specialization_fkey;
ALTER TABLE IF EXISTS ONLY public.appointments DROP CONSTRAINT IF EXISTS appointments_patient_id_fkey;
ALTER TABLE IF EXISTS ONLY public.appointments DROP CONSTRAINT IF EXISTS appointments_doctor_id_fkey;
DROP INDEX IF EXISTS public.users_role_is_active_idx;
DROP INDEX IF EXISTS public.users_name_lower_idx;
DROP INDEX IF EXISTS public.users_email_key;
DROP INDEX IF EXISTS public.users_created_at_idx;
DROP INDEX IF EXISTS public.specializations_name_key;
DROP INDEX IF EXISTS public.reviews_doctor_id_created_at_idx;
DROP INDEX IF EXISTS public.reviews_appointment_id_key;
DROP INDEX IF EXISTS public.refresh_tokens_user_id_idx;
DROP INDEX IF EXISTS public.refresh_tokens_token_hash_key;
DROP INDEX IF EXISTS public.prescriptions_patient_id_created_at_idx;
DROP INDEX IF EXISTS public.prescriptions_doctor_id_created_at_idx;
DROP INDEX IF EXISTS public.prescriptions_appointment_id_key;
DROP INDEX IF EXISTS public.prescription_items_prescription_id_medicine_id_key;
DROP INDEX IF EXISTS public.prescription_items_medicine_id_idx;
DROP INDEX IF EXISTS public.patients_user_id_key;
DROP INDEX IF EXISTS public.orders_status_created_at_idx;
DROP INDEX IF EXISTS public.orders_patient_id_created_at_idx;
DROP INDEX IF EXISTS public.order_items_order_id_medicine_id_key;
DROP INDEX IF EXISTS public.order_items_medicine_id_idx;
DROP INDEX IF EXISTS public.notifications_user_id_is_read_created_at_idx;
DROP INDEX IF EXISTS public.medicines_name_lower_idx;
DROP INDEX IF EXISTS public.medicines_name_key;
DROP INDEX IF EXISTS public.medicines_is_active_stock_idx;
DROP INDEX IF EXISTS public.medicines_expiry_date_idx;
DROP INDEX IF EXISTS public.medicines_category_idx;
DROP INDEX IF EXISTS public.lab_tests_name_key;
DROP INDEX IF EXISTS public.lab_bookings_status_idx;
DROP INDEX IF EXISTS public.lab_bookings_patient_id_created_at_idx;
DROP INDEX IF EXISTS public.lab_bookings_ordered_by_doctor_id_idx;
DROP INDEX IF EXISTS public.doctors_user_id_key;
DROP INDEX IF EXISTS public.doctors_specialization_idx;
DROP INDEX IF EXISTS public.doctors_is_available_rating_idx;
DROP INDEX IF EXISTS public.doctors_consultation_fee_idx;
DROP INDEX IF EXISTS public.appointments_patient_slot_active_key;
DROP INDEX IF EXISTS public.appointments_patient_id_appointment_date_idx;
DROP INDEX IF EXISTS public.appointments_doctor_slot_active_key;
DROP INDEX IF EXISTS public.appointments_doctor_id_appointment_date_idx;
DROP INDEX IF EXISTS public.appointments_appointment_date_status_idx;
ALTER TABLE IF EXISTS ONLY public.users DROP CONSTRAINT IF EXISTS users_pkey;
ALTER TABLE IF EXISTS ONLY public.specializations DROP CONSTRAINT IF EXISTS specializations_pkey;
ALTER TABLE IF EXISTS ONLY public.reviews DROP CONSTRAINT IF EXISTS reviews_pkey;
ALTER TABLE IF EXISTS ONLY public.refresh_tokens DROP CONSTRAINT IF EXISTS refresh_tokens_pkey;
ALTER TABLE IF EXISTS ONLY public.prescriptions DROP CONSTRAINT IF EXISTS prescriptions_pkey;
ALTER TABLE IF EXISTS ONLY public.prescription_items DROP CONSTRAINT IF EXISTS prescription_items_pkey;
ALTER TABLE IF EXISTS ONLY public.patients DROP CONSTRAINT IF EXISTS patients_pkey;
ALTER TABLE IF EXISTS ONLY public.orders DROP CONSTRAINT IF EXISTS orders_pkey;
ALTER TABLE IF EXISTS ONLY public.order_items DROP CONSTRAINT IF EXISTS order_items_pkey;
ALTER TABLE IF EXISTS ONLY public.notifications DROP CONSTRAINT IF EXISTS notifications_pkey;
ALTER TABLE IF EXISTS ONLY public.medicines DROP CONSTRAINT IF EXISTS medicines_pkey;
ALTER TABLE IF EXISTS ONLY public.lab_tests DROP CONSTRAINT IF EXISTS lab_tests_pkey;
ALTER TABLE IF EXISTS ONLY public.lab_bookings DROP CONSTRAINT IF EXISTS lab_bookings_pkey;
ALTER TABLE IF EXISTS ONLY public.doctors DROP CONSTRAINT IF EXISTS doctors_pkey;
ALTER TABLE IF EXISTS ONLY public.appointments DROP CONSTRAINT IF EXISTS appointments_pkey;
ALTER TABLE IF EXISTS ONLY public._prisma_migrations DROP CONSTRAINT IF EXISTS _prisma_migrations_pkey;
ALTER TABLE IF EXISTS public.users ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.specializations ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.reviews ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.refresh_tokens ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.prescriptions ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.prescription_items ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.patients ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.orders ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.order_items ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.notifications ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.medicines ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.lab_tests ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.lab_bookings ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.doctors ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.appointments ALTER COLUMN id DROP DEFAULT;
DROP SEQUENCE IF EXISTS public.users_id_seq;
DROP TABLE IF EXISTS public.users;
DROP SEQUENCE IF EXISTS public.specializations_id_seq;
DROP TABLE IF EXISTS public.specializations;
DROP SEQUENCE IF EXISTS public.reviews_id_seq;
DROP TABLE IF EXISTS public.reviews;
DROP SEQUENCE IF EXISTS public.refresh_tokens_id_seq;
DROP TABLE IF EXISTS public.refresh_tokens;
DROP SEQUENCE IF EXISTS public.prescriptions_id_seq;
DROP TABLE IF EXISTS public.prescriptions;
DROP SEQUENCE IF EXISTS public.prescription_items_id_seq;
DROP TABLE IF EXISTS public.prescription_items;
DROP SEQUENCE IF EXISTS public.patients_id_seq;
DROP TABLE IF EXISTS public.patients;
DROP SEQUENCE IF EXISTS public.orders_id_seq;
DROP TABLE IF EXISTS public.orders;
DROP SEQUENCE IF EXISTS public.order_items_id_seq;
DROP TABLE IF EXISTS public.order_items;
DROP SEQUENCE IF EXISTS public.notifications_id_seq;
DROP TABLE IF EXISTS public.notifications;
DROP SEQUENCE IF EXISTS public.medicines_id_seq;
DROP TABLE IF EXISTS public.medicines;
DROP SEQUENCE IF EXISTS public.lab_tests_id_seq;
DROP TABLE IF EXISTS public.lab_tests;
DROP SEQUENCE IF EXISTS public.lab_bookings_id_seq;
DROP TABLE IF EXISTS public.lab_bookings;
DROP SEQUENCE IF EXISTS public.doctors_id_seq;
DROP TABLE IF EXISTS public.doctors;
DROP SEQUENCE IF EXISTS public.appointments_id_seq;
DROP TABLE IF EXISTS public.appointments;
DROP TABLE IF EXISTS public._prisma_migrations;
DROP TYPE IF EXISTS public."Role";
DROP TYPE IF EXISTS public."OrderStatus";
DROP TYPE IF EXISTS public."NotificationType";
DROP TYPE IF EXISTS public."LabBookingStatus";
DROP TYPE IF EXISTS public."Gender";
DROP TYPE IF EXISTS public."AppointmentStatus";
--
-- Name: AppointmentStatus; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public."AppointmentStatus" AS ENUM (
    'CONFIRMED',
    'COMPLETED',
    'CANCELLED',
    'NO_SHOW'
);


--
-- Name: Gender; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public."Gender" AS ENUM (
    'MALE',
    'FEMALE',
    'OTHER'
);


--
-- Name: LabBookingStatus; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public."LabBookingStatus" AS ENUM (
    'BOOKED',
    'SAMPLE_COLLECTED',
    'REPORT_READY'
);


--
-- Name: NotificationType; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public."NotificationType" AS ENUM (
    'APPOINTMENT',
    'PRESCRIPTION',
    'ORDER',
    'LAB',
    'SYSTEM'
);


--
-- Name: OrderStatus; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public."OrderStatus" AS ENUM (
    'PENDING',
    'DELIVERED',
    'CANCELLED'
);


--
-- Name: Role; Type: TYPE; Schema: public; Owner: -
--

CREATE TYPE public."Role" AS ENUM (
    'ADMIN',
    'DOCTOR',
    'PATIENT',
    'PHARMACIST'
);


SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: _prisma_migrations; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public._prisma_migrations (
    id character varying(36) NOT NULL,
    checksum character varying(64) NOT NULL,
    finished_at timestamp with time zone,
    migration_name character varying(255) NOT NULL,
    logs text,
    rolled_back_at timestamp with time zone,
    started_at timestamp with time zone DEFAULT now() NOT NULL,
    applied_steps_count integer DEFAULT 0 NOT NULL
);


--
-- Name: appointments; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.appointments (
    id integer NOT NULL,
    patient_id integer NOT NULL,
    doctor_id integer NOT NULL,
    appointment_date date NOT NULL,
    slot_time time(0) without time zone NOT NULL,
    reason text NOT NULL,
    status public."AppointmentStatus" DEFAULT 'CONFIRMED'::public."AppointmentStatus" NOT NULL,
    consultation_fee numeric(10,2) NOT NULL,
    cancel_reason character varying(300),
    created_at timestamp(3) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at timestamp(3) with time zone NOT NULL
);


--
-- Name: appointments_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.appointments_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: appointments_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.appointments_id_seq OWNED BY public.appointments.id;


--
-- Name: doctors; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.doctors (
    id integer NOT NULL,
    user_id integer NOT NULL,
    specialization character varying(80) NOT NULL,
    qualifications character varying(200) NOT NULL,
    experience_years integer NOT NULL,
    consultation_fee numeric(10,2) NOT NULL,
    rating numeric(2,1) DEFAULT 0 NOT NULL,
    rating_count integer DEFAULT 0 NOT NULL,
    bio text DEFAULT ''::text NOT NULL,
    timings jsonb NOT NULL,
    is_available boolean DEFAULT true NOT NULL,
    CONSTRAINT doctors_experience_non_negative CHECK ((experience_years >= 0)),
    CONSTRAINT doctors_fee_non_negative CHECK ((consultation_fee >= (0)::numeric)),
    CONSTRAINT doctors_rating_range CHECK (((rating >= (0)::numeric) AND (rating <= (5)::numeric)))
);


--
-- Name: doctors_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.doctors_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: doctors_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.doctors_id_seq OWNED BY public.doctors.id;


--
-- Name: lab_bookings; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.lab_bookings (
    id integer NOT NULL,
    patient_id integer NOT NULL,
    lab_test_id integer NOT NULL,
    ordered_by_doctor_id integer,
    prescription_id integer,
    booking_date date NOT NULL,
    status public."LabBookingStatus" DEFAULT 'BOOKED'::public."LabBookingStatus" NOT NULL,
    price numeric(10,2) NOT NULL,
    result_summary text,
    report_url character varying(300),
    report_file character varying(200),
    created_at timestamp(3) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at timestamp(3) with time zone NOT NULL
);


--
-- Name: lab_bookings_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.lab_bookings_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: lab_bookings_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.lab_bookings_id_seq OWNED BY public.lab_bookings.id;


--
-- Name: lab_tests; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.lab_tests (
    id integer NOT NULL,
    name character varying(120) NOT NULL,
    description text DEFAULT ''::text NOT NULL,
    price numeric(10,2) NOT NULL,
    turnaround_hours integer NOT NULL,
    is_active boolean DEFAULT true NOT NULL,
    CONSTRAINT lab_tests_price_non_negative CHECK ((price >= (0)::numeric)),
    CONSTRAINT lab_tests_turnaround_positive CHECK ((turnaround_hours >= 1))
);


--
-- Name: lab_tests_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.lab_tests_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: lab_tests_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.lab_tests_id_seq OWNED BY public.lab_tests.id;


--
-- Name: medicines; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.medicines (
    id integer NOT NULL,
    name character varying(120) NOT NULL,
    category character varying(60) NOT NULL,
    description text DEFAULT ''::text NOT NULL,
    price numeric(10,2) NOT NULL,
    stock integer DEFAULT 0 NOT NULL,
    expiry_date date NOT NULL,
    is_active boolean DEFAULT true NOT NULL,
    created_at timestamp(3) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at timestamp(3) with time zone NOT NULL,
    CONSTRAINT medicines_price_non_negative CHECK ((price >= (0)::numeric)),
    CONSTRAINT medicines_stock_non_negative CHECK ((stock >= 0))
);


--
-- Name: medicines_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.medicines_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: medicines_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.medicines_id_seq OWNED BY public.medicines.id;


--
-- Name: notifications; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.notifications (
    id integer NOT NULL,
    user_id integer NOT NULL,
    type public."NotificationType" NOT NULL,
    title character varying(120) NOT NULL,
    message character varying(400) NOT NULL,
    link character varying(200),
    is_read boolean DEFAULT false NOT NULL,
    created_at timestamp(3) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: notifications_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.notifications_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: notifications_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.notifications_id_seq OWNED BY public.notifications.id;


--
-- Name: order_items; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.order_items (
    id integer NOT NULL,
    order_id integer NOT NULL,
    medicine_id integer NOT NULL,
    quantity integer NOT NULL,
    price numeric(10,2) NOT NULL,
    CONSTRAINT order_items_price_non_negative CHECK ((price >= (0)::numeric)),
    CONSTRAINT order_items_quantity_positive CHECK ((quantity >= 1))
);


--
-- Name: order_items_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.order_items_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: order_items_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.order_items_id_seq OWNED BY public.order_items.id;


--
-- Name: orders; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.orders (
    id integer NOT NULL,
    patient_id integer NOT NULL,
    prescription_id integer,
    total_amount numeric(10,2) NOT NULL,
    status public."OrderStatus" DEFAULT 'PENDING'::public."OrderStatus" NOT NULL,
    created_at timestamp(3) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at timestamp(3) with time zone NOT NULL,
    CONSTRAINT orders_total_non_negative CHECK ((total_amount >= (0)::numeric))
);


--
-- Name: orders_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.orders_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: orders_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.orders_id_seq OWNED BY public.orders.id;


--
-- Name: patients; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.patients (
    id integer NOT NULL,
    user_id integer NOT NULL,
    age integer,
    gender public."Gender",
    blood_group character varying(5),
    address character varying(300),
    allergies character varying(300),
    emergency_contact character varying(15),
    CONSTRAINT patients_age_range CHECK (((age IS NULL) OR ((age >= 0) AND (age <= 130))))
);


--
-- Name: patients_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.patients_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: patients_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.patients_id_seq OWNED BY public.patients.id;


--
-- Name: prescription_items; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.prescription_items (
    id integer NOT NULL,
    prescription_id integer NOT NULL,
    medicine_id integer NOT NULL,
    dose character varying(60) NOT NULL,
    frequency character varying(60) NOT NULL,
    duration character varying(60) NOT NULL,
    quantity integer NOT NULL,
    CONSTRAINT prescription_items_quantity_positive CHECK ((quantity >= 1))
);


--
-- Name: prescription_items_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.prescription_items_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: prescription_items_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.prescription_items_id_seq OWNED BY public.prescription_items.id;


--
-- Name: prescriptions; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.prescriptions (
    id integer NOT NULL,
    appointment_id integer NOT NULL,
    doctor_id integer NOT NULL,
    patient_id integer NOT NULL,
    diagnosis character varying(300) DEFAULT ''::character varying NOT NULL,
    notes text DEFAULT ''::text NOT NULL,
    created_at timestamp(3) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at timestamp(3) with time zone NOT NULL
);


--
-- Name: prescriptions_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.prescriptions_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: prescriptions_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.prescriptions_id_seq OWNED BY public.prescriptions.id;


--
-- Name: refresh_tokens; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.refresh_tokens (
    id integer NOT NULL,
    user_id integer NOT NULL,
    token_hash character varying(64) NOT NULL,
    expires_at timestamp(3) with time zone NOT NULL,
    revoked_at timestamp(3) with time zone,
    created_at timestamp(3) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: refresh_tokens_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.refresh_tokens_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: refresh_tokens_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.refresh_tokens_id_seq OWNED BY public.refresh_tokens.id;


--
-- Name: reviews; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.reviews (
    id integer NOT NULL,
    doctor_id integer NOT NULL,
    patient_id integer NOT NULL,
    appointment_id integer NOT NULL,
    rating integer NOT NULL,
    comment character varying(500) DEFAULT ''::character varying NOT NULL,
    created_at timestamp(3) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    CONSTRAINT reviews_rating_range CHECK (((rating >= 1) AND (rating <= 5)))
);


--
-- Name: reviews_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.reviews_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: reviews_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.reviews_id_seq OWNED BY public.reviews.id;


--
-- Name: specializations; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.specializations (
    id integer NOT NULL,
    name character varying(80) NOT NULL,
    department character varying(80) NOT NULL,
    symptoms text DEFAULT ''::text NOT NULL
);


--
-- Name: specializations_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.specializations_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: specializations_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.specializations_id_seq OWNED BY public.specializations.id;


--
-- Name: users; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.users (
    id integer NOT NULL,
    name character varying(120) NOT NULL,
    email character varying(160) NOT NULL,
    password_hash character varying(100) NOT NULL,
    phone character varying(15),
    role public."Role" NOT NULL,
    is_active boolean DEFAULT true NOT NULL,
    created_at timestamp(3) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at timestamp(3) with time zone NOT NULL
);


--
-- Name: users_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.users_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: users_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.users_id_seq OWNED BY public.users.id;


--
-- Name: appointments id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.appointments ALTER COLUMN id SET DEFAULT nextval('public.appointments_id_seq'::regclass);


--
-- Name: doctors id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.doctors ALTER COLUMN id SET DEFAULT nextval('public.doctors_id_seq'::regclass);


--
-- Name: lab_bookings id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.lab_bookings ALTER COLUMN id SET DEFAULT nextval('public.lab_bookings_id_seq'::regclass);


--
-- Name: lab_tests id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.lab_tests ALTER COLUMN id SET DEFAULT nextval('public.lab_tests_id_seq'::regclass);


--
-- Name: medicines id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.medicines ALTER COLUMN id SET DEFAULT nextval('public.medicines_id_seq'::regclass);


--
-- Name: notifications id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.notifications ALTER COLUMN id SET DEFAULT nextval('public.notifications_id_seq'::regclass);


--
-- Name: order_items id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.order_items ALTER COLUMN id SET DEFAULT nextval('public.order_items_id_seq'::regclass);


--
-- Name: orders id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.orders ALTER COLUMN id SET DEFAULT nextval('public.orders_id_seq'::regclass);


--
-- Name: patients id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.patients ALTER COLUMN id SET DEFAULT nextval('public.patients_id_seq'::regclass);


--
-- Name: prescription_items id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.prescription_items ALTER COLUMN id SET DEFAULT nextval('public.prescription_items_id_seq'::regclass);


--
-- Name: prescriptions id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.prescriptions ALTER COLUMN id SET DEFAULT nextval('public.prescriptions_id_seq'::regclass);


--
-- Name: refresh_tokens id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.refresh_tokens ALTER COLUMN id SET DEFAULT nextval('public.refresh_tokens_id_seq'::regclass);


--
-- Name: reviews id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.reviews ALTER COLUMN id SET DEFAULT nextval('public.reviews_id_seq'::regclass);


--
-- Name: specializations id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.specializations ALTER COLUMN id SET DEFAULT nextval('public.specializations_id_seq'::regclass);


--
-- Name: users id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.users ALTER COLUMN id SET DEFAULT nextval('public.users_id_seq'::regclass);


--
-- Data for Name: _prisma_migrations; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public._prisma_migrations (id, checksum, finished_at, migration_name, logs, rolled_back_at, started_at, applied_steps_count) FROM stdin;
202678d2-d09f-427a-aaa9-32fbdfa5f80f	81034ca3a2b52ca4dc85e5d2386a26148845d61e35c4aa3caf2d7ca4e79d2260	2026-12-07 05:24:51.81773+00	20261207050557_init	\N	\N	2026-12-07 05:24:51.774759+00	1
9ccbd1c3-e8c8-4abb-94b6-1e84de392dcf	0b5d07f59af3f5b501a37bcc0b1ebf3b9b391650ad4566dff28f0ca137c9d16d	2026-12-07 05:24:51.823942+00	20261207050600_integrity_constraints	\N	\N	2026-12-07 05:24:51.81829+00	1
\.


--
-- Data for Name: appointments; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) FROM stdin;
1	1	1	2026-11-27	11:00:00	Chest discomfort and high BP readings	COMPLETED	800.00	\N	2026-11-24 02:30:00+00	2026-12-07 06:12:00.194+00
2	1	5	2026-12-03	10:30:00	Fever and cold for three days	COMPLETED	500.00	\N	2026-11-29 13:30:00+00	2026-12-07 06:12:00.196+00
3	1	2	2026-11-30	17:30:00	Skin rash on forearm	CANCELLED	600.00	Cancelled by patient	2026-11-29 05:30:00+00	2026-12-07 06:12:00.196+00
4	1	5	2026-12-09	10:00:00	Follow-up after viral fever	CONFIRMED	500.00	\N	2026-12-05 07:30:00+00	2026-12-07 06:12:00.197+00
5	1	2	2026-11-24	10:30:00	Itchy rash on forearm	COMPLETED	600.00	\N	2026-11-20 02:30:00+00	2026-12-07 06:12:00.205+00
6	4	2	2026-11-24	18:00:00	Itchy rash on forearm	COMPLETED	600.00	\N	2026-11-23 12:30:00+00	2026-12-07 06:12:00.206+00
7	1	2	2026-11-24	13:30:00	Acne flare-up on face	CANCELLED	600.00	Cancelled by patient	2026-11-21 12:30:00+00	2026-12-07 06:12:00.207+00
8	2	3	2026-11-24	09:30:00	Vaccination visit	NO_SHOW	700.00	\N	2026-11-21 07:30:00+00	2026-12-07 06:12:00.207+00
9	8	5	2026-11-24	09:00:00	Fever and cold	COMPLETED	500.00	\N	2026-11-21 09:30:00+00	2026-12-07 06:12:00.208+00
10	4	7	2026-11-24	17:00:00	Routine check-up	COMPLETED	750.00	\N	2026-11-23 09:30:00+00	2026-12-07 06:12:00.209+00
11	7	7	2026-11-24	18:30:00	Period pain	COMPLETED	750.00	\N	2026-11-23 06:30:00+00	2026-12-07 06:12:00.209+00
12	6	7	2026-11-24	09:30:00	Period pain	COMPLETED	750.00	\N	2026-11-21 12:30:00+00	2026-12-07 06:12:00.21+00
13	3	10	2026-11-24	09:00:00	Persistent headache	COMPLETED	400.00	\N	2026-11-21 12:30:00+00	2026-12-07 06:12:00.21+00
14	6	10	2026-11-24	10:00:00	Stomach ache and acidity	COMPLETED	400.00	\N	2026-11-22 10:30:00+00	2026-12-07 06:12:00.211+00
15	1	12	2026-11-24	12:30:00	Neck stiffness	NO_SHOW	1100.00	\N	2026-11-20 11:30:00+00	2026-12-07 06:12:00.212+00
16	8	12	2026-11-24	10:00:00	Ankle sprain follow-up	COMPLETED	1100.00	\N	2026-11-20 11:30:00+00	2026-12-07 06:12:00.213+00
17	6	2	2026-11-25	10:00:00	Acne flare-up on face	COMPLETED	600.00	\N	2026-11-21 06:30:00+00	2026-12-07 06:12:00.214+00
18	5	2	2026-11-25	12:30:00	Dry skin and eczema	COMPLETED	600.00	\N	2026-11-22 03:30:00+00	2026-12-07 06:12:00.215+00
19	5	9	2026-11-25	19:00:00	Follow-up after ECG	COMPLETED	650.00	\N	2026-11-22 14:30:00+00	2026-12-07 06:12:00.216+00
20	2	9	2026-11-25	11:20:00	Follow-up after ECG	COMPLETED	650.00	\N	2026-11-23 05:30:00+00	2026-12-07 06:12:00.217+00
21	8	11	2026-11-25	09:30:00	Dry skin and eczema	COMPLETED	450.00	\N	2026-11-23 14:30:00+00	2026-12-07 06:12:00.22+00
22	3	11	2026-11-25	19:30:00	Dry skin and eczema	COMPLETED	450.00	\N	2026-11-24 09:30:00+00	2026-12-07 06:12:00.222+00
23	2	12	2026-11-25	18:00:00	Knee pain while walking	COMPLETED	1100.00	\N	2026-11-24 05:30:00+00	2026-12-07 06:12:00.223+00
24	2	12	2026-11-25	10:30:00	Lower back pain	COMPLETED	1100.00	\N	2026-11-24 02:30:00+00	2026-12-07 06:12:00.224+00
25	6	12	2026-11-25	19:30:00	Neck stiffness	COMPLETED	1100.00	\N	2026-11-23 12:30:00+00	2026-12-07 06:12:00.224+00
26	3	2	2026-11-26	11:00:00	Acne flare-up on face	COMPLETED	600.00	\N	2026-11-23 06:30:00+00	2026-12-07 06:12:00.225+00
27	8	3	2026-11-26	11:30:00	Poor appetite in toddler	COMPLETED	700.00	\N	2026-11-23 08:30:00+00	2026-12-07 06:12:00.226+00
28	5	3	2026-11-26	18:00:00	Vaccination visit	COMPLETED	700.00	\N	2026-11-22 10:30:00+00	2026-12-07 06:12:00.227+00
29	1	5	2026-11-26	17:30:00	Fatigue and weakness	COMPLETED	500.00	\N	2026-11-25 04:30:00+00	2026-12-07 06:12:00.228+00
30	8	6	2026-11-26	12:30:00	Dizziness in the morning	COMPLETED	1000.00	\N	2026-11-22 07:30:00+00	2026-12-07 06:12:00.228+00
31	4	6	2026-11-26	10:30:00	Recurring migraine	COMPLETED	1000.00	\N	2026-11-22 10:30:00+00	2026-12-07 06:12:00.229+00
32	2	6	2026-11-26	17:00:00	Recurring migraine	COMPLETED	1000.00	\N	2026-11-25 11:30:00+00	2026-12-07 06:12:00.23+00
33	1	10	2026-11-26	10:30:00	Persistent headache	COMPLETED	400.00	\N	2026-11-24 07:30:00+00	2026-12-07 06:12:00.231+00
34	8	10	2026-11-26	09:00:00	Persistent headache	COMPLETED	400.00	\N	2026-11-24 13:30:00+00	2026-12-07 06:12:00.231+00
35	3	11	2026-11-26	16:30:00	Itchy rash on forearm	COMPLETED	450.00	\N	2026-11-25 02:30:00+00	2026-12-07 06:12:00.232+00
36	2	11	2026-11-26	17:30:00	Acne flare-up on face	COMPLETED	450.00	\N	2026-11-22 10:30:00+00	2026-12-07 06:12:00.232+00
37	3	2	2026-11-27	12:30:00	Hair fall for three months	COMPLETED	600.00	\N	2026-11-23 06:30:00+00	2026-12-07 06:12:00.233+00
38	4	2	2026-11-27	11:30:00	Hair fall for three months	CANCELLED	600.00	Cancelled by patient	2026-11-25 06:30:00+00	2026-12-07 06:12:00.234+00
39	2	2	2026-11-27	12:00:00	Dry skin and eczema	COMPLETED	600.00	\N	2026-11-23 08:30:00+00	2026-12-07 06:12:00.234+00
40	2	6	2026-11-27	13:00:00	Tingling in fingers	CANCELLED	1000.00	Cancelled by patient	2026-11-24 11:30:00+00	2026-12-07 06:12:00.235+00
41	3	6	2026-11-27	12:00:00	Recurring migraine	COMPLETED	1000.00	\N	2026-11-23 09:30:00+00	2026-12-07 06:12:00.236+00
42	1	8	2026-11-27	10:30:00	Sore throat for a week	COMPLETED	550.00	\N	2026-11-25 08:30:00+00	2026-12-07 06:12:00.237+00
43	5	9	2026-11-27	12:20:00	BP review and medication check	COMPLETED	650.00	\N	2026-11-24 12:30:00+00	2026-12-07 06:12:00.237+00
44	7	9	2026-11-27	11:00:00	BP review and medication check	NO_SHOW	650.00	\N	2026-11-24 13:30:00+00	2026-12-07 06:12:00.238+00
45	2	9	2026-11-27	13:40:00	BP review and medication check	COMPLETED	650.00	\N	2026-11-26 02:30:00+00	2026-12-07 06:12:00.239+00
46	4	10	2026-11-27	15:00:00	Fatigue and weakness	COMPLETED	400.00	\N	2026-11-23 05:30:00+00	2026-12-07 06:12:00.24+00
47	7	10	2026-11-27	11:30:00	Persistent headache	COMPLETED	400.00	\N	2026-11-23 11:30:00+00	2026-12-07 06:12:00.24+00
48	1	11	2026-11-27	10:00:00	Acne flare-up on face	CANCELLED	450.00	Cancelled by patient	2026-11-25 09:30:00+00	2026-12-07 06:12:00.241+00
49	1	11	2026-11-27	18:00:00	Dry skin and eczema	COMPLETED	450.00	\N	2026-11-25 12:30:00+00	2026-12-07 06:12:00.242+00
50	4	11	2026-11-27	09:30:00	Hair fall for three months	COMPLETED	450.00	\N	2026-11-23 13:30:00+00	2026-12-07 06:12:00.243+00
51	3	1	2026-11-28	12:30:00	Follow-up after ECG	COMPLETED	800.00	\N	2026-11-26 10:30:00+00	2026-12-07 06:12:00.243+00
52	8	1	2026-11-28	17:30:00	Follow-up after ECG	NO_SHOW	800.00	\N	2026-11-27 05:30:00+00	2026-12-07 06:12:00.244+00
53	3	1	2026-11-28	18:00:00	Follow-up after ECG	COMPLETED	800.00	\N	2026-11-26 02:30:00+00	2026-12-07 06:12:00.245+00
54	3	2	2026-11-28	10:00:00	Itchy rash on forearm	COMPLETED	600.00	\N	2026-11-25 09:30:00+00	2026-12-07 06:12:00.246+00
55	8	2	2026-11-28	10:30:00	Itchy rash on forearm	COMPLETED	600.00	\N	2026-11-26 03:30:00+00	2026-12-07 06:12:00.246+00
56	3	6	2026-11-28	11:30:00	Recurring migraine	COMPLETED	1000.00	\N	2026-11-26 11:30:00+00	2026-12-07 06:12:00.247+00
57	7	6	2026-11-28	10:00:00	Sleep disturbance	COMPLETED	1000.00	\N	2026-11-27 09:30:00+00	2026-12-07 06:12:00.247+00
58	4	6	2026-11-28	13:00:00	Tingling in fingers	CANCELLED	1000.00	Cancelled by patient	2026-11-27 11:30:00+00	2026-12-07 06:12:00.248+00
59	3	8	2026-11-28	10:30:00	Ringing in the ears	CANCELLED	550.00	Cancelled by patient	2026-11-27 06:30:00+00	2026-12-07 06:12:00.249+00
60	6	8	2026-11-28	11:30:00	Sore throat for a week	COMPLETED	550.00	\N	2026-11-25 13:30:00+00	2026-12-07 06:12:00.25+00
61	8	8	2026-11-28	10:00:00	Ear pain	COMPLETED	550.00	\N	2026-11-25 14:30:00+00	2026-12-07 06:12:00.25+00
62	8	11	2026-11-28	12:30:00	Itchy rash on forearm	COMPLETED	450.00	\N	2026-11-27 05:30:00+00	2026-12-07 06:12:00.251+00
63	5	11	2026-11-28	12:00:00	Hair fall for three months	COMPLETED	450.00	\N	2026-11-27 14:30:00+00	2026-12-07 06:12:00.252+00
64	4	1	2026-11-29	12:00:00	Palpitations while climbing stairs	COMPLETED	800.00	\N	2026-11-27 07:30:00+00	2026-12-07 06:12:00.252+00
65	6	1	2026-11-29	10:00:00	Chest pain since two days	NO_SHOW	800.00	\N	2026-11-25 08:30:00+00	2026-12-07 06:12:00.253+00
66	4	1	2026-11-29	10:30:00	Palpitations while climbing stairs	COMPLETED	800.00	\N	2026-11-25 06:30:00+00	2026-12-07 06:12:00.254+00
67	1	4	2026-11-29	11:00:00	Knee pain while walking	COMPLETED	900.00	\N	2026-11-26 03:30:00+00	2026-12-07 06:12:00.254+00
68	2	4	2026-11-29	13:20:00	Lower back pain	CANCELLED	900.00	Cancelled by patient	2026-11-26 07:30:00+00	2026-12-07 06:12:00.255+00
69	6	4	2026-11-29	10:20:00	Neck stiffness	COMPLETED	900.00	\N	2026-11-26 11:30:00+00	2026-12-07 06:12:00.255+00
70	6	5	2026-11-29	12:00:00	Fever and cold	COMPLETED	500.00	\N	2026-11-28 06:30:00+00	2026-12-07 06:12:00.256+00
71	6	5	2026-11-29	11:30:00	Persistent headache	COMPLETED	500.00	\N	2026-11-25 03:30:00+00	2026-12-07 06:12:00.257+00
72	5	9	2026-11-29	13:20:00	Palpitations while climbing stairs	COMPLETED	650.00	\N	2026-11-26 14:30:00+00	2026-12-07 06:12:00.257+00
73	2	11	2026-11-29	12:00:00	Hair fall for three months	COMPLETED	450.00	\N	2026-11-27 05:30:00+00	2026-12-07 06:12:00.258+00
74	4	1	2026-11-30	12:30:00	BP review and medication check	COMPLETED	800.00	\N	2026-11-27 07:30:00+00	2026-12-07 06:12:00.259+00
75	3	1	2026-11-30	18:30:00	Follow-up after ECG	COMPLETED	800.00	\N	2026-11-29 10:30:00+00	2026-12-07 06:12:00.259+00
76	5	2	2026-11-30	13:30:00	Acne flare-up on face	COMPLETED	600.00	\N	2026-11-29 12:30:00+00	2026-12-07 06:12:00.26+00
77	2	2	2026-11-30	11:30:00	Hair fall for three months	COMPLETED	600.00	\N	2026-11-28 14:30:00+00	2026-12-07 06:12:00.261+00
78	2	4	2026-11-30	13:00:00	Neck stiffness	COMPLETED	900.00	\N	2026-11-28 07:30:00+00	2026-12-07 06:12:00.261+00
79	8	4	2026-11-30	20:20:00	Neck stiffness	COMPLETED	900.00	\N	2026-11-26 12:30:00+00	2026-12-07 06:12:00.262+00
80	8	4	2026-11-30	11:20:00	Ankle sprain follow-up	CANCELLED	900.00	Cancelled by patient	2026-11-26 06:30:00+00	2026-12-07 06:12:00.262+00
81	8	6	2026-11-30	11:00:00	Tingling in fingers	COMPLETED	1000.00	\N	2026-11-29 12:30:00+00	2026-12-07 06:12:00.263+00
82	2	8	2026-11-30	11:00:00	Sore throat for a week	COMPLETED	550.00	\N	2026-11-28 10:30:00+00	2026-12-07 06:12:00.264+00
83	7	8	2026-11-30	10:30:00	Ear pain	COMPLETED	550.00	\N	2026-11-28 07:30:00+00	2026-12-07 06:12:00.264+00
84	1	9	2026-11-30	20:20:00	Chest pain since two days	COMPLETED	650.00	\N	2026-11-29 10:30:00+00	2026-12-07 06:12:00.265+00
85	4	10	2026-11-30	18:30:00	Stomach ache and acidity	COMPLETED	400.00	\N	2026-11-27 07:30:00+00	2026-12-07 06:12:00.266+00
86	3	10	2026-11-30	10:30:00	Fever and cold	COMPLETED	400.00	\N	2026-11-29 03:30:00+00	2026-12-07 06:12:00.267+00
87	5	10	2026-11-30	15:30:00	Fatigue and weakness	COMPLETED	400.00	\N	2026-11-27 08:30:00+00	2026-12-07 06:12:00.268+00
88	6	11	2026-11-30	19:30:00	Acne flare-up on face	COMPLETED	450.00	\N	2026-11-26 03:30:00+00	2026-12-07 06:12:00.268+00
89	1	11	2026-11-30	09:00:00	Dry skin and eczema	COMPLETED	450.00	\N	2026-11-29 11:30:00+00	2026-12-07 06:12:00.269+00
90	6	12	2026-11-30	12:30:00	Knee pain while walking	COMPLETED	1100.00	\N	2026-11-29 07:30:00+00	2026-12-07 06:12:00.269+00
91	7	12	2026-11-30	13:30:00	Lower back pain	COMPLETED	1100.00	\N	2026-11-26 14:30:00+00	2026-12-07 06:12:00.27+00
92	8	12	2026-11-30	17:30:00	Ankle sprain follow-up	COMPLETED	1100.00	\N	2026-11-26 05:30:00+00	2026-12-07 06:12:00.271+00
93	3	1	2026-12-01	09:00:00	Follow-up after ECG	COMPLETED	800.00	\N	2026-11-29 07:30:00+00	2026-12-07 06:12:00.271+00
94	5	1	2026-12-01	11:00:00	Palpitations while climbing stairs	COMPLETED	800.00	\N	2026-11-28 08:30:00+00	2026-12-07 06:12:00.272+00
95	2	2	2026-12-01	13:30:00	Acne flare-up on face	COMPLETED	600.00	\N	2026-11-30 03:30:00+00	2026-12-07 06:12:00.272+00
96	8	2	2026-12-01	12:30:00	Dry skin and eczema	COMPLETED	600.00	\N	2026-11-30 03:30:00+00	2026-12-07 06:12:00.273+00
97	1	8	2026-12-01	19:30:00	Sore throat for a week	CANCELLED	550.00	Cancelled by patient	2026-11-27 09:30:00+00	2026-12-07 06:12:00.274+00
98	4	8	2026-12-01	12:00:00	Sore throat for a week	COMPLETED	550.00	\N	2026-11-28 13:30:00+00	2026-12-07 06:12:00.274+00
99	4	10	2026-12-01	09:00:00	Fever and cold	COMPLETED	400.00	\N	2026-11-29 04:30:00+00	2026-12-07 06:12:00.275+00
100	2	12	2026-12-01	13:00:00	Knee pain while walking	COMPLETED	1100.00	\N	2026-11-30 11:30:00+00	2026-12-07 06:12:00.275+00
101	8	3	2026-12-02	10:00:00	Child fever and cough	COMPLETED	700.00	\N	2026-11-29 07:30:00+00	2026-12-07 06:12:00.276+00
102	1	3	2026-12-02	09:30:00	Growth check-up	CANCELLED	700.00	Cancelled by patient	2026-12-01 12:30:00+00	2026-12-07 06:12:00.276+00
103	6	5	2026-12-02	16:30:00	Fever and cold	CANCELLED	500.00	Cancelled by patient	2026-11-28 09:30:00+00	2026-12-07 06:12:00.277+00
104	2	6	2026-12-02	19:30:00	Dizziness in the morning	COMPLETED	1000.00	\N	2026-11-30 13:30:00+00	2026-12-07 06:12:00.277+00
105	5	6	2026-12-02	13:00:00	Dizziness in the morning	COMPLETED	1000.00	\N	2026-11-30 11:30:00+00	2026-12-07 06:12:00.278+00
106	6	7	2026-12-02	09:00:00	Routine check-up	COMPLETED	750.00	\N	2026-12-01 03:30:00+00	2026-12-07 06:12:00.279+00
107	7	7	2026-12-02	09:30:00	Routine check-up	COMPLETED	750.00	\N	2026-12-01 13:30:00+00	2026-12-07 06:12:00.279+00
108	1	8	2026-12-02	12:00:00	Ear pain	COMPLETED	550.00	\N	2026-12-01 05:30:00+00	2026-12-07 06:12:00.28+00
109	3	10	2026-12-02	09:00:00	Fever and cold	COMPLETED	400.00	\N	2026-11-28 04:30:00+00	2026-12-07 06:12:00.28+00
110	7	11	2026-12-02	12:30:00	Hair fall for three months	NO_SHOW	450.00	\N	2026-11-28 04:30:00+00	2026-12-07 06:12:00.281+00
111	2	11	2026-12-02	20:00:00	Itchy rash on forearm	NO_SHOW	450.00	\N	2026-11-28 14:30:00+00	2026-12-07 06:12:00.282+00
112	6	12	2026-12-02	13:30:00	Lower back pain	COMPLETED	1100.00	\N	2026-11-30 09:30:00+00	2026-12-07 06:12:00.282+00
113	7	12	2026-12-02	12:00:00	Neck stiffness	COMPLETED	1100.00	\N	2026-11-28 11:30:00+00	2026-12-07 06:12:00.283+00
114	4	2	2026-12-03	11:00:00	Itchy rash on forearm	COMPLETED	600.00	\N	2026-11-30 04:30:00+00	2026-12-07 06:12:00.283+00
115	1	2	2026-12-03	10:00:00	Itchy rash on forearm	COMPLETED	600.00	\N	2026-12-01 09:30:00+00	2026-12-07 06:12:00.284+00
116	8	2	2026-12-03	17:30:00	Hair fall for three months	COMPLETED	600.00	\N	2026-12-02 11:30:00+00	2026-12-07 06:12:00.284+00
117	4	5	2026-12-03	12:00:00	Fever and cold	COMPLETED	500.00	\N	2026-11-29 12:30:00+00	2026-12-07 06:12:00.285+00
118	3	5	2026-12-03	09:00:00	Fever and cold	COMPLETED	500.00	\N	2026-11-30 07:30:00+00	2026-12-07 06:12:00.286+00
119	2	6	2026-12-03	13:00:00	Dizziness in the morning	CANCELLED	1000.00	Cancelled by patient	2026-12-01 06:30:00+00	2026-12-07 06:12:00.286+00
120	6	7	2026-12-03	15:30:00	Routine check-up	COMPLETED	750.00	\N	2026-12-02 06:30:00+00	2026-12-07 06:12:00.287+00
121	2	7	2026-12-03	11:00:00	PCOS follow-up	COMPLETED	750.00	\N	2026-11-29 05:30:00+00	2026-12-07 06:12:00.288+00
122	2	8	2026-12-03	17:00:00	Sore throat for a week	COMPLETED	550.00	\N	2026-12-02 13:30:00+00	2026-12-07 06:12:00.288+00
123	5	10	2026-12-03	18:30:00	Stomach ache and acidity	CANCELLED	400.00	Cancelled by patient	2026-12-01 10:30:00+00	2026-12-07 06:12:00.289+00
124	3	10	2026-12-03	09:30:00	Fatigue and weakness	NO_SHOW	400.00	\N	2026-11-30 09:30:00+00	2026-12-07 06:12:00.289+00
125	5	1	2026-12-04	11:00:00	Chest pain since two days	COMPLETED	800.00	\N	2026-12-02 09:30:00+00	2026-12-07 06:12:00.29+00
126	1	2	2026-12-04	13:30:00	Itchy rash on forearm	COMPLETED	600.00	\N	2026-12-02 05:30:00+00	2026-12-07 06:12:00.29+00
127	4	5	2026-12-04	11:00:00	Fatigue and weakness	COMPLETED	500.00	\N	2026-11-30 09:30:00+00	2026-12-07 06:12:00.291+00
128	5	7	2026-12-04	09:00:00	PCOS follow-up	COMPLETED	750.00	\N	2026-12-03 10:30:00+00	2026-12-07 06:12:00.291+00
129	4	8	2026-12-04	13:00:00	Ear pain	COMPLETED	550.00	\N	2026-11-30 11:30:00+00	2026-12-07 06:12:00.292+00
130	6	8	2026-12-04	17:30:00	Blocked nose and sinus pressure	COMPLETED	550.00	\N	2026-12-02 08:30:00+00	2026-12-07 06:12:00.293+00
131	4	8	2026-12-04	12:00:00	Ear pain	COMPLETED	550.00	\N	2026-11-30 08:30:00+00	2026-12-07 06:12:00.293+00
132	3	9	2026-12-04	11:00:00	BP review and medication check	NO_SHOW	650.00	\N	2026-12-01 07:30:00+00	2026-12-07 06:12:00.294+00
133	8	11	2026-12-04	12:30:00	Acne flare-up on face	COMPLETED	450.00	\N	2026-12-03 08:30:00+00	2026-12-07 06:12:00.295+00
134	3	11	2026-12-04	12:00:00	Hair fall for three months	NO_SHOW	450.00	\N	2026-12-02 04:30:00+00	2026-12-07 06:12:00.295+00
135	1	11	2026-12-04	11:30:00	Dry skin and eczema	COMPLETED	450.00	\N	2026-12-01 04:30:00+00	2026-12-07 06:12:00.295+00
136	8	1	2026-12-05	18:30:00	Chest pain since two days	CANCELLED	800.00	Cancelled by patient	2026-12-01 11:30:00+00	2026-12-07 06:12:00.296+00
137	1	1	2026-12-05	12:30:00	BP review and medication check	COMPLETED	800.00	\N	2026-12-02 03:30:00+00	2026-12-07 06:12:00.296+00
138	2	5	2026-12-05	12:00:00	Fatigue and weakness	COMPLETED	500.00	\N	2026-12-01 09:30:00+00	2026-12-07 06:12:00.297+00
139	4	5	2026-12-05	09:00:00	Fever and cold	NO_SHOW	500.00	\N	2026-12-03 10:30:00+00	2026-12-07 06:12:00.297+00
140	5	5	2026-12-05	17:00:00	Persistent headache	COMPLETED	500.00	\N	2026-12-04 09:30:00+00	2026-12-07 06:12:00.298+00
141	2	6	2026-12-05	10:00:00	Sleep disturbance	CANCELLED	1000.00	Cancelled by patient	2026-12-02 04:30:00+00	2026-12-07 06:12:00.299+00
142	1	6	2026-12-05	10:30:00	Dizziness in the morning	COMPLETED	1000.00	\N	2026-12-03 12:30:00+00	2026-12-07 06:12:00.299+00
143	1	8	2026-12-05	13:30:00	Sore throat for a week	COMPLETED	550.00	\N	2026-12-03 04:30:00+00	2026-12-07 06:12:00.3+00
144	6	8	2026-12-05	11:30:00	Ringing in the ears	COMPLETED	550.00	\N	2026-12-03 14:30:00+00	2026-12-07 06:12:00.302+00
145	5	8	2026-12-05	10:00:00	Sore throat for a week	COMPLETED	550.00	\N	2026-12-01 13:30:00+00	2026-12-07 06:12:00.303+00
146	1	11	2026-12-05	10:00:00	Hair fall for three months	CANCELLED	450.00	Cancelled by patient	2026-12-03 03:30:00+00	2026-12-07 06:12:00.305+00
147	3	1	2026-12-06	11:00:00	Follow-up after ECG	COMPLETED	800.00	\N	2026-12-04 13:30:00+00	2026-12-07 06:12:00.306+00
148	3	1	2026-12-06	10:00:00	Palpitations while climbing stairs	COMPLETED	800.00	\N	2026-12-05 05:30:00+00	2026-12-07 06:12:00.306+00
149	8	5	2026-12-06	11:30:00	Fatigue and weakness	COMPLETED	500.00	\N	2026-12-05 12:30:00+00	2026-12-07 06:12:00.307+00
150	1	5	2026-12-06	11:00:00	Fatigue and weakness	COMPLETED	500.00	\N	2026-12-02 14:30:00+00	2026-12-07 06:12:00.307+00
151	7	9	2026-12-06	11:20:00	Chest pain since two days	COMPLETED	650.00	\N	2026-12-04 02:30:00+00	2026-12-07 06:12:00.308+00
152	2	9	2026-12-06	11:40:00	BP review and medication check	COMPLETED	650.00	\N	2026-12-05 10:30:00+00	2026-12-07 06:12:00.309+00
153	7	11	2026-12-06	12:30:00	Acne flare-up on face	COMPLETED	450.00	\N	2026-12-02 05:30:00+00	2026-12-07 06:12:00.309+00
154	3	11	2026-12-06	12:00:00	Dry skin and eczema	COMPLETED	450.00	\N	2026-12-04 14:30:00+00	2026-12-07 06:12:00.31+00
155	2	1	2026-12-07	09:00:00	Follow-up after ECG	COMPLETED	800.00	\N	2026-12-05 04:30:00+00	2026-12-07 06:12:00.31+00
156	3	1	2026-12-07	09:30:00	BP review and medication check	CONFIRMED	800.00	\N	2026-12-03 04:30:00+00	2026-12-07 06:12:00.311+00
157	4	1	2026-12-07	10:30:00	Palpitations while climbing stairs	CONFIRMED	800.00	\N	2026-12-06 12:30:00+00	2026-12-07 06:12:00.311+00
158	5	1	2026-12-07	11:30:00	Chest pain since two days	CONFIRMED	800.00	\N	2026-12-05 12:30:00+00	2026-12-07 06:12:00.312+00
159	6	1	2026-12-07	12:00:00	Breathlessness on exertion	CONFIRMED	800.00	\N	2026-12-04 07:30:00+00	2026-12-07 06:12:00.312+00
160	8	2	2026-12-07	12:00:00	Itchy rash on forearm	CONFIRMED	600.00	\N	2026-12-04 07:30:00+00	2026-12-07 06:12:00.313+00
161	8	2	2026-12-07	17:00:00	Acne flare-up on face	CONFIRMED	600.00	\N	2026-12-03 09:30:00+00	2026-12-07 06:12:00.313+00
162	6	3	2026-12-07	16:00:00	Vaccination visit	CONFIRMED	700.00	\N	2026-12-04 14:30:00+00	2026-12-07 06:12:00.314+00
163	4	4	2026-12-07	19:00:00	Knee pain while walking	CONFIRMED	900.00	\N	2026-12-04 03:30:00+00	2026-12-07 06:12:00.314+00
164	4	5	2026-12-07	09:00:00	Stomach ache and acidity	CONFIRMED	500.00	\N	2026-12-04 13:30:00+00	2026-12-07 06:12:00.315+00
165	5	5	2026-12-07	17:00:00	Persistent headache	CONFIRMED	500.00	\N	2026-12-05 03:30:00+00	2026-12-07 06:12:00.316+00
166	7	6	2026-12-07	10:00:00	Recurring migraine	CONFIRMED	1000.00	\N	2026-12-06 02:30:00+00	2026-12-07 06:12:00.318+00
167	6	7	2026-12-07	09:30:00	PCOS follow-up	CONFIRMED	750.00	\N	2026-12-04 14:30:00+00	2026-12-07 06:12:00.318+00
168	2	7	2026-12-07	15:00:00	Routine check-up	CONFIRMED	750.00	\N	2026-12-05 13:30:00+00	2026-12-07 06:12:00.319+00
169	2	8	2026-12-07	17:30:00	Ringing in the ears	CONFIRMED	550.00	\N	2026-12-04 08:30:00+00	2026-12-07 06:12:00.319+00
170	2	8	2026-12-07	11:30:00	Ringing in the ears	CONFIRMED	550.00	\N	2026-12-04 11:30:00+00	2026-12-07 06:12:00.32+00
171	3	9	2026-12-07	12:20:00	BP review and medication check	CONFIRMED	650.00	\N	2026-12-05 10:30:00+00	2026-12-07 06:12:00.331+00
172	2	9	2026-12-07	12:00:00	Palpitations while climbing stairs	CONFIRMED	650.00	\N	2026-12-05 13:30:00+00	2026-12-07 06:12:00.332+00
173	6	10	2026-12-07	18:00:00	Fever and cold	CONFIRMED	400.00	\N	2026-12-06 12:30:00+00	2026-12-07 06:12:00.333+00
174	7	10	2026-12-07	18:30:00	Fatigue and weakness	CONFIRMED	400.00	\N	2026-12-04 09:30:00+00	2026-12-07 06:12:00.333+00
175	7	11	2026-12-07	18:00:00	Acne flare-up on face	CONFIRMED	450.00	\N	2026-12-04 14:30:00+00	2026-12-07 06:12:00.334+00
176	6	12	2026-12-07	19:30:00	Neck stiffness	CONFIRMED	1100.00	\N	2026-12-03 12:30:00+00	2026-12-07 06:12:00.334+00
177	3	5	2026-12-08	16:30:00	Stomach ache and acidity	CONFIRMED	500.00	\N	2026-12-04 05:30:00+00	2026-12-07 06:12:00.335+00
178	3	12	2026-12-08	19:00:00	Lower back pain	CONFIRMED	1100.00	\N	2026-12-05 07:30:00+00	2026-12-07 06:12:00.336+00
179	3	11	2026-12-08	20:30:00	Itchy rash on forearm	CONFIRMED	450.00	\N	2026-12-06 12:30:00+00	2026-12-07 06:12:00.336+00
180	2	10	2026-12-08	17:30:00	Stomach ache and acidity	CONFIRMED	400.00	\N	2026-12-04 06:30:00+00	2026-12-07 06:12:00.337+00
181	5	6	2026-12-09	19:30:00	Sleep disturbance	CONFIRMED	1000.00	\N	2026-12-06 11:30:00+00	2026-12-07 06:12:00.337+00
182	6	1	2026-12-09	09:30:00	BP review and medication check	CONFIRMED	800.00	\N	2026-12-06 08:30:00+00	2026-12-07 06:12:00.338+00
183	6	9	2026-12-09	18:00:00	Chest pain since two days	CONFIRMED	650.00	\N	2026-12-06 09:30:00+00	2026-12-07 06:12:00.34+00
184	8	7	2026-12-09	11:30:00	Routine check-up	CONFIRMED	750.00	\N	2026-12-07 05:30:00+00	2026-12-07 06:12:00.34+00
185	5	2	2026-12-09	18:30:00	Hair fall for three months	CONFIRMED	600.00	\N	2026-12-07 13:30:00+00	2026-12-07 06:12:00.341+00
186	7	5	2026-12-10	10:00:00	Persistent headache	CONFIRMED	500.00	\N	2026-12-08 02:30:00+00	2026-12-07 06:12:00.342+00
187	3	3	2026-12-10	18:30:00	Child fever and cough	CONFIRMED	700.00	\N	2026-12-09 09:30:00+00	2026-12-07 06:12:00.342+00
188	7	7	2026-12-10	11:30:00	PCOS follow-up	CONFIRMED	750.00	\N	2026-12-08 03:30:00+00	2026-12-07 06:12:00.351+00
189	5	6	2026-12-10	11:30:00	Dizziness in the morning	CONFIRMED	1000.00	\N	2026-12-06 05:30:00+00	2026-12-07 06:12:00.352+00
190	3	5	2026-12-11	18:00:00	Fatigue and weakness	CONFIRMED	500.00	\N	2026-12-07 11:30:00+00	2026-12-07 06:12:00.354+00
191	6	12	2026-12-11	13:00:00	Knee pain while walking	CONFIRMED	1100.00	\N	2026-12-10 09:30:00+00	2026-12-07 06:12:00.355+00
192	5	4	2026-12-11	12:20:00	Neck stiffness	CONFIRMED	900.00	\N	2026-12-07 12:30:00+00	2026-12-07 06:12:00.356+00
193	6	11	2026-12-11	18:00:00	Acne flare-up on face	CONFIRMED	450.00	\N	2026-12-08 13:30:00+00	2026-12-07 06:12:00.356+00
194	7	1	2026-12-11	09:00:00	Chest pain since two days	CONFIRMED	800.00	\N	2026-12-08 13:30:00+00	2026-12-07 06:12:00.357+00
195	2	4	2026-12-12	12:20:00	Lower back pain	CONFIRMED	900.00	\N	2026-12-10 13:30:00+00	2026-12-07 06:12:00.358+00
196	5	9	2026-12-12	12:00:00	BP review and medication check	CONFIRMED	650.00	\N	2026-12-10 14:30:00+00	2026-12-07 06:12:00.358+00
197	6	5	2026-12-12	17:00:00	Persistent headache	CONFIRMED	500.00	\N	2026-12-10 14:30:00+00	2026-12-07 06:12:00.359+00
\.


--
-- Data for Name: doctors; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.doctors (id, user_id, specialization, qualifications, experience_years, consultation_fee, rating, rating_count, bio, timings, is_available) FROM stdin;
1	3	Cardiologist	MBBS, MD (Cardiology)	14	800.00	4.8	9	Senior cardiologist focused on preventive heart care, hypertension and lipid disorders. Believes every treatment plan should start with a conversation.	{"days": {"fri": [{"end": "13:00", "start": "09:00"}, {"end": "21:00", "start": "16:00"}], "mon": [{"end": "13:00", "start": "09:00"}, {"end": "21:00", "start": "16:00"}], "sat": [{"end": "13:00", "start": "09:00"}, {"end": "21:00", "start": "16:00"}], "sun": [{"end": "13:00", "start": "10:00"}], "thu": [{"end": "13:00", "start": "09:00"}, {"end": "21:00", "start": "16:00"}], "tue": [{"end": "13:00", "start": "09:00"}, {"end": "21:00", "start": "16:00"}], "wed": [{"end": "13:00", "start": "09:00"}, {"end": "21:00", "start": "16:00"}]}, "slotMinutes": 30}	t
2	4	Dermatologist	MBBS, MD (Dermatology)	9	600.00	4.7	9	Treats acne, eczema and hair disorders with evidence based protocols and minimal medication.	{"days": {"fri": [{"end": "14:00", "start": "10:00"}, {"end": "20:00", "start": "17:00"}], "mon": [{"end": "14:00", "start": "10:00"}, {"end": "20:00", "start": "17:00"}], "sat": [{"end": "14:00", "start": "10:00"}], "sun": [], "thu": [{"end": "14:00", "start": "10:00"}, {"end": "20:00", "start": "17:00"}], "tue": [{"end": "14:00", "start": "10:00"}, {"end": "20:00", "start": "17:00"}], "wed": [{"end": "14:00", "start": "10:00"}, {"end": "20:00", "start": "17:00"}]}, "slotMinutes": 30}	t
3	5	Pediatrician	MBBS, DCH, MD (Pediatrics)	12	700.00	5.0	3	Pediatrician with a special interest in childhood nutrition, immunisation and developmental milestones.	{"days": {"fri": [{"end": "12:00", "start": "09:00"}, {"end": "19:00", "start": "15:00"}], "mon": [{"end": "12:00", "start": "09:00"}, {"end": "19:00", "start": "15:00"}], "sat": [], "sun": [], "thu": [{"end": "12:00", "start": "09:00"}, {"end": "19:00", "start": "15:00"}], "tue": [{"end": "12:00", "start": "09:00"}, {"end": "19:00", "start": "15:00"}], "wed": [{"end": "12:00", "start": "09:00"}, {"end": "19:00", "start": "15:00"}]}, "slotMinutes": 30}	t
4	6	Orthopedic	MBBS, MS (Orthopedics)	11	900.00	5.0	2	Orthopedic surgeon handling sports injuries, joint pain and fracture management.	{"days": {"fri": [{"end": "15:00", "start": "11:00"}, {"end": "21:00", "start": "18:00"}], "mon": [{"end": "15:00", "start": "11:00"}, {"end": "21:00", "start": "18:00"}], "sat": [{"end": "16:00", "start": "10:00"}], "sun": [{"end": "14:00", "start": "10:00"}], "thu": [], "tue": [], "wed": [{"end": "15:00", "start": "11:00"}, {"end": "21:00", "start": "18:00"}]}, "slotMinutes": 20}	t
5	7	General Physician	MBBS, MD (Internal Medicine)	7	500.00	4.5	4	Your first stop for fevers, infections, diabetes and lifestyle conditions.	{"days": {"fri": [{"end": "13:00", "start": "09:00"}, {"end": "21:00", "start": "16:00"}], "mon": [{"end": "13:00", "start": "09:00"}, {"end": "21:00", "start": "16:00"}], "sat": [{"end": "13:00", "start": "09:00"}, {"end": "21:00", "start": "16:00"}], "sun": [{"end": "13:00", "start": "10:00"}], "thu": [{"end": "13:00", "start": "09:00"}, {"end": "21:00", "start": "16:00"}], "tue": [{"end": "13:00", "start": "09:00"}, {"end": "21:00", "start": "16:00"}], "wed": [{"end": "13:00", "start": "09:00"}, {"end": "21:00", "start": "16:00"}]}, "slotMinutes": 30}	t
6	8	Neurologist	MBBS, MD, DM (Neurology)	15	1000.00	4.8	5	Neurologist experienced in migraine, epilepsy and movement disorders.	{"days": {"fri": [{"end": "14:00", "start": "10:00"}, {"end": "20:00", "start": "17:00"}], "mon": [{"end": "14:00", "start": "10:00"}, {"end": "20:00", "start": "17:00"}], "sat": [{"end": "14:00", "start": "10:00"}], "sun": [], "thu": [{"end": "14:00", "start": "10:00"}, {"end": "20:00", "start": "17:00"}], "tue": [{"end": "14:00", "start": "10:00"}, {"end": "20:00", "start": "17:00"}], "wed": [{"end": "14:00", "start": "10:00"}, {"end": "20:00", "start": "17:00"}]}, "slotMinutes": 30}	t
7	9	Gynecologist	MBBS, MS (Obstetrics & Gynecology)	10	750.00	4.6	5	Supports women through pregnancy, PCOS management and preventive screening.	{"days": {"fri": [{"end": "12:00", "start": "09:00"}, {"end": "19:00", "start": "15:00"}], "mon": [{"end": "12:00", "start": "09:00"}, {"end": "19:00", "start": "15:00"}], "sat": [], "sun": [], "thu": [{"end": "12:00", "start": "09:00"}, {"end": "19:00", "start": "15:00"}], "tue": [{"end": "12:00", "start": "09:00"}, {"end": "19:00", "start": "15:00"}], "wed": [{"end": "12:00", "start": "09:00"}, {"end": "19:00", "start": "15:00"}]}, "slotMinutes": 30}	t
8	10	ENT Specialist	MBBS, MS (ENT)	6	550.00	5.0	8	ENT specialist for sinus, tonsil and hearing related concerns.	{"days": {"fri": [{"end": "14:00", "start": "10:00"}, {"end": "20:00", "start": "17:00"}], "mon": [{"end": "14:00", "start": "10:00"}, {"end": "20:00", "start": "17:00"}], "sat": [{"end": "14:00", "start": "10:00"}], "sun": [], "thu": [{"end": "14:00", "start": "10:00"}, {"end": "20:00", "start": "17:00"}], "tue": [{"end": "14:00", "start": "10:00"}, {"end": "20:00", "start": "17:00"}], "wed": [{"end": "14:00", "start": "10:00"}, {"end": "20:00", "start": "17:00"}]}, "slotMinutes": 30}	t
9	11	Cardiologist	MBBS, DNB (Cardiology)	6	650.00	4.5	6	Cardiologist working on early detection of heart disease in young adults.	{"days": {"fri": [{"end": "15:00", "start": "11:00"}, {"end": "21:00", "start": "18:00"}], "mon": [{"end": "15:00", "start": "11:00"}, {"end": "21:00", "start": "18:00"}], "sat": [{"end": "16:00", "start": "10:00"}], "sun": [{"end": "14:00", "start": "10:00"}], "thu": [], "tue": [], "wed": [{"end": "15:00", "start": "11:00"}, {"end": "21:00", "start": "18:00"}]}, "slotMinutes": 20}	t
10	12	General Physician	MBBS, MD (General Medicine)	20	400.00	4.7	7	Family physician with two decades of experience across chronic and acute care.	{"days": {"fri": [{"end": "12:00", "start": "09:00"}, {"end": "19:00", "start": "15:00"}], "mon": [{"end": "12:00", "start": "09:00"}, {"end": "19:00", "start": "15:00"}], "sat": [], "sun": [], "thu": [{"end": "12:00", "start": "09:00"}, {"end": "19:00", "start": "15:00"}], "tue": [{"end": "12:00", "start": "09:00"}, {"end": "19:00", "start": "15:00"}], "wed": [{"end": "12:00", "start": "09:00"}, {"end": "19:00", "start": "15:00"}]}, "slotMinutes": 30}	t
11	13	Dermatologist	MBBS, DDVL	5	450.00	4.8	8	Dermatologist interested in pigmentation, allergies and pediatric skin care.	{"days": {"fri": [{"end": "13:00", "start": "09:00"}, {"end": "21:00", "start": "16:00"}], "mon": [{"end": "13:00", "start": "09:00"}, {"end": "21:00", "start": "16:00"}], "sat": [{"end": "13:00", "start": "09:00"}, {"end": "21:00", "start": "16:00"}], "sun": [{"end": "13:00", "start": "10:00"}], "thu": [{"end": "13:00", "start": "09:00"}, {"end": "21:00", "start": "16:00"}], "tue": [{"end": "13:00", "start": "09:00"}, {"end": "21:00", "start": "16:00"}], "wed": [{"end": "13:00", "start": "09:00"}, {"end": "21:00", "start": "16:00"}]}, "slotMinutes": 30}	t
12	14	Orthopedic	MBBS, MS, MCh (Orthopedics)	18	1100.00	4.3	4	Joint replacement specialist who prefers conservative treatment wherever possible.	{"days": {"fri": [{"end": "14:00", "start": "10:00"}, {"end": "20:00", "start": "17:00"}], "mon": [{"end": "14:00", "start": "10:00"}, {"end": "20:00", "start": "17:00"}], "sat": [{"end": "14:00", "start": "10:00"}], "sun": [], "thu": [{"end": "14:00", "start": "10:00"}, {"end": "20:00", "start": "17:00"}], "tue": [{"end": "14:00", "start": "10:00"}, {"end": "20:00", "start": "17:00"}], "wed": [{"end": "14:00", "start": "10:00"}, {"end": "20:00", "start": "17:00"}]}, "slotMinutes": 30}	t
\.


--
-- Data for Name: lab_bookings; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.lab_bookings (id, patient_id, lab_test_id, ordered_by_doctor_id, prescription_id, booking_date, status, price, result_summary, report_url, report_file, created_at, updated_at) FROM stdin;
1	1	2	1	1	2026-11-27	SAMPLE_COLLECTED	600.00	\N	\N	\N	2026-12-07 06:12:00.202+00	2026-12-07 06:12:00.202+00
2	1	1	\N	\N	2026-12-02	REPORT_READY	350.00	Haemoglobin 13.4 g/dL, WBC 7,200 /cumm, Platelets 2.6 lakh /cumm. All parameters are within the normal reference range.	/api/v1/lab-bookings/2/report	\N	2026-12-07 06:12:00.485+00	2026-12-07 06:12:00.486+00
3	1	6	\N	\N	2026-12-08	BOOKED	1200.00	\N	\N	\N	2026-12-07 06:12:00.487+00	2026-12-07 06:12:00.487+00
4	2	5	\N	\N	2026-12-07	BOOKED	550.00	\N	\N	\N	2026-12-07 06:12:00.487+00	2026-12-07 06:12:00.487+00
5	3	1	\N	\N	2026-12-06	SAMPLE_COLLECTED	350.00	\N	\N	\N	2026-12-07 06:12:00.487+00	2026-12-07 06:12:00.487+00
6	5	3	\N	\N	2026-12-07	BOOKED	450.00	\N	\N	\N	2026-12-07 06:12:00.487+00	2026-12-07 06:12:00.487+00
\.


--
-- Data for Name: lab_tests; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.lab_tests (id, name, description, price, turnaround_hours, is_active) FROM stdin;
1	Complete Blood Count (CBC)	Measures red cells, white cells, haemoglobin and platelets.	350.00	12	t
2	Lipid Profile	Total cholesterol, HDL, LDL and triglycerides after fasting.	600.00	24	t
3	HbA1c	Three month average blood glucose.	450.00	24	t
4	Liver Function Test (LFT)	Enzymes and proteins that reflect liver health.	700.00	24	t
5	Thyroid Profile (T3, T4, TSH)	Screens for hypo and hyperthyroidism.	550.00	36	t
6	Vitamin D (25-OH)	Checks vitamin D deficiency.	1200.00	48	t
7	Kidney Function Test (KFT)	Urea, creatinine and electrolytes.	650.00	24	t
8	Urine Routine	Physical, chemical and microscopic urine examination.	200.00	8	t
\.


--
-- Data for Name: medicines; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.medicines (id, name, category, description, price, stock, expiry_date, is_active, created_at, updated_at) FROM stdin;
1	Paracetamol 650	Fever & Pain	Relieves fever and mild to moderate pain.	32.00	120	2028-05-30	t	2026-12-07 06:12:00.188+00	2026-12-07 06:12:00.188+00
2	Cetirizine 10mg	Allergy	Antihistamine for allergies, sneezing and itching.	18.00	8	2028-01-11	t	2026-12-07 06:12:00.188+00	2026-12-07 06:12:00.188+00
3	Azithromycin 250	Antibiotic	Macrolide antibiotic for bacterial infections.	145.00	0	2027-10-03	t	2026-12-07 06:12:00.188+00	2026-12-07 06:12:00.188+00
4	Vitamin C 500mg	Supplements	Immunity support chewable tablets.	60.00	200	2028-08-18	t	2026-12-07 06:12:00.188+00	2026-12-07 06:12:00.188+00
5	Omeprazole 20mg	Gastro	Reduces stomach acid for acidity and reflux.	55.00	90	2028-03-31	t	2026-12-07 06:12:00.188+00	2026-12-07 06:12:00.188+00
6	Amoxicillin 500	Antibiotic	Broad spectrum penicillin antibiotic.	98.00	75	2027-12-07	t	2026-12-07 06:12:00.188+00	2026-12-07 06:12:00.188+00
7	Ibuprofen 400	Fever & Pain	Anti-inflammatory pain reliever.	28.00	150	2028-04-20	t	2026-12-07 06:12:00.188+00	2026-12-07 06:12:00.188+00
8	Atorvastatin 10mg	Cardiac	Lowers LDL cholesterol.	110.00	64	2028-03-01	t	2026-12-07 06:12:00.188+00	2026-12-07 06:12:00.188+00
9	Amlodipine 5mg	Cardiac	Calcium channel blocker for blood pressure.	42.00	88	2028-05-10	t	2026-12-07 06:12:00.188+00	2026-12-07 06:12:00.188+00
10	Metformin 500mg	Diabetes	First line therapy for type 2 diabetes.	36.00	140	2028-08-08	t	2026-12-07 06:12:00.188+00	2026-12-07 06:12:00.188+00
11	Pantoprazole 40mg	Gastro	Proton pump inhibitor for gastric ulcers.	72.00	5	2028-01-01	t	2026-12-07 06:12:00.188+00	2026-12-07 06:12:00.188+00
12	ORS Sachet	Hydration	Oral rehydration salts.	22.00	300	2028-11-06	t	2026-12-07 06:12:00.188+00	2026-12-07 06:12:00.188+00
13	Cough Syrup DX	Cold & Cough	Dextromethorphan based cough suppressant.	95.00	40	2026-11-17	t	2026-12-07 06:12:00.188+00	2026-12-07 06:12:00.188+00
14	Levocetirizine 5mg	Allergy	Non drowsy antihistamine.	30.00	110	2026-12-22	t	2026-12-07 06:12:00.188+00	2026-12-07 06:12:00.188+00
15	Calcium + Vitamin D3	Supplements	Bone health supplement.	135.00	95	2028-06-19	t	2026-12-07 06:12:00.188+00	2026-12-07 06:12:00.188+00
16	Diclofenac Gel	Fever & Pain	Topical gel for joint and muscle pain.	85.00	48	2028-02-10	t	2026-12-07 06:12:00.188+00	2026-12-07 06:12:00.188+00
17	Clotrimazole Cream	Skin Care	Antifungal cream for skin infections.	68.00	56	2028-03-21	t	2026-12-07 06:12:00.188+00	2026-12-07 06:12:00.188+00
18	Sumatriptan 50mg	Neuro	Acute treatment for migraine attacks.	180.00	30	2028-01-21	t	2026-12-07 06:12:00.188+00	2026-12-07 06:12:00.188+00
19	Montelukast 10mg	Respiratory	Prevents asthma and allergic rhinitis symptoms.	125.00	70	2027-12-22	t	2026-12-07 06:12:00.188+00	2026-12-07 06:12:00.188+00
20	Iron + Folic Acid	Supplements	Supports healthy haemoglobin levels.	48.00	160	2028-07-19	t	2026-12-07 06:12:00.188+00	2026-12-07 06:12:00.188+00
21	Zinc Syrup	Supplements	Pediatric zinc supplement.	76.00	9	2027-11-22	t	2026-12-07 06:12:00.188+00	2026-12-07 06:12:00.188+00
22	Salbutamol Inhaler	Respiratory	Fast acting bronchodilator.	210.00	24	2028-02-20	t	2026-12-07 06:12:00.188+00	2026-12-07 06:12:00.188+00
\.


--
-- Data for Name: notifications; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.notifications (id, user_id, type, title, message, link, is_read, created_at) FROM stdin;
1	15	LAB	Lab report ready	Your Complete Blood Count (CBC) report is ready to download.	/lab-tests	f	2026-12-07 06:12:00.488+00
2	15	PRESCRIPTION	New prescription	Dr. Kavya Shah shared a prescription. You can order the medicines now.	/prescriptions	f	2026-12-07 06:12:00.488+00
3	15	APPOINTMENT	Appointment confirmed	Your follow-up with Dr. Kavya Shah is confirmed.	/appointments	t	2026-12-07 06:12:00.488+00
4	3	APPOINTMENT	Queue ready	You have 5 patients scheduled today.	/appointments	f	2026-12-07 06:12:00.488+00
5	1	SYSTEM	Low stock alert	Some medicines are running low. Review the pharmacy inventory.	/medicines	f	2026-12-07 06:12:00.488+00
\.


--
-- Data for Name: order_items; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.order_items (id, order_id, medicine_id, quantity, price) FROM stdin;
1	1	9	1	42.00
2	1	8	1	110.00
3	1	4	1	60.00
4	2	1	1	32.00
5	2	2	1	18.00
6	2	12	1	22.00
7	3	4	2	60.00
8	3	12	3	22.00
9	4	17	2	68.00
10	4	21	1	76.00
11	4	12	1	22.00
12	5	10	1	36.00
13	5	1	1	32.00
14	6	21	2	76.00
15	6	16	1	85.00
16	7	7	2	28.00
17	7	4	1	60.00
18	7	16	1	85.00
19	7	5	2	55.00
20	8	19	1	125.00
21	8	14	3	30.00
22	9	5	1	55.00
23	9	6	3	98.00
24	9	9	1	42.00
25	9	7	1	28.00
26	10	5	3	55.00
27	10	4	1	60.00
28	11	3	2	145.00
29	11	4	1	60.00
\.


--
-- Data for Name: orders; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.orders (id, patient_id, prescription_id, total_amount, status, created_at, updated_at) FROM stdin;
1	1	1	212.00	DELIVERED	2026-12-06 00:12:00.471+00	2026-12-07 06:12:00.471+00
2	1	2	72.00	PENDING	2026-12-07 04:12:00.473+00	2026-12-07 06:12:00.474+00
3	1	3	186.00	DELIVERED	2026-12-01 21:12:00.475+00	2026-12-07 06:12:00.476+00
4	4	4	234.00	DELIVERED	2026-12-01 08:12:00.477+00	2026-12-07 06:12:00.477+00
5	6	5	68.00	DELIVERED	2026-12-04 08:12:00.478+00	2026-12-07 06:12:00.478+00
6	6	6	237.00	DELIVERED	2026-12-03 15:12:00.479+00	2026-12-07 06:12:00.479+00
7	5	7	311.00	DELIVERED	2026-12-04 16:12:00.48+00	2026-12-07 06:12:00.48+00
8	2	8	215.00	PENDING	2026-12-06 18:12:00.481+00	2026-12-07 06:12:00.482+00
9	8	9	419.00	PENDING	2026-12-06 21:12:00.482+00	2026-12-07 06:12:00.483+00
10	8	10	225.00	PENDING	2026-12-06 20:12:00.483+00	2026-12-07 06:12:00.484+00
11	2	11	350.00	CANCELLED	2026-12-06 20:12:00.484+00	2026-12-07 06:12:00.485+00
\.


--
-- Data for Name: patients; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.patients (id, user_id, age, gender, blood_group, address, allergies, emergency_contact) FROM stdin;
1	15	28	FEMALE	B+	14 Lake View Road, Pune	Penicillin	9820000101
2	16	35	MALE	O+	22 MG Road, Bengaluru	\N	9820000102
3	17	42	MALE	A+	5 Marine Drive, Mumbai	Sulfa drugs	9820000103
4	18	31	FEMALE	AB+	9 Jubilee Hills, Hyderabad	\N	9820000104
5	19	52	MALE	B-	31 Sector 17, Chandigarh	Dust, pollen	9820000105
6	20	26	FEMALE	O-	7 Park Street, Kolkata	\N	9820000106
7	21	8	MALE	A-	18 Civil Lines, Delhi	Peanuts	9820000107
8	22	61	FEMALE	A+	3 Beach Road, Kochi	\N	9820000108
\.


--
-- Data for Name: prescription_items; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) FROM stdin;
1	1	9	1 tab	Twice daily	5 days	10
2	1	8	Apply thin layer	Twice daily	7 days	1
3	1	4	1 tab	Thrice daily	3 days	9
4	2	1	1 tab	Thrice daily	3 days	9
5	2	2	Apply thin layer	Twice daily	7 days	1
6	2	12	Apply thin layer	Twice daily	7 days	1
7	3	4	1 tab	Once at night	10 days	10
8	3	12	1 tab	Once at night	10 days	10
9	4	17	1 tab	Once at night	10 days	10
10	4	21	1 tab	Once at night	10 days	10
11	4	12	1 tab	Thrice daily	3 days	9
12	5	10	5 ml	Twice daily	5 days	1
13	5	1	Apply thin layer	Twice daily	7 days	1
14	6	21	1 tab	Once daily	30 days	30
15	6	16	5 ml	Twice daily	5 days	1
16	7	7	1 tab	Thrice daily	3 days	9
17	7	4	5 ml	Twice daily	5 days	1
18	7	16	1 tab	Once at night	10 days	10
19	7	5	1 tab	Once daily	30 days	30
20	8	19	1 tab	Once daily	30 days	30
21	8	14	1 tab	Once daily	30 days	30
22	9	5	5 ml	Twice daily	5 days	1
23	9	6	1 tab	Once at night	10 days	10
24	9	9	Apply thin layer	Twice daily	7 days	1
25	9	7	Apply thin layer	Twice daily	7 days	1
26	10	5	1 tab	Twice daily	5 days	10
27	10	4	Apply thin layer	Twice daily	7 days	1
28	11	3	1 tab	Thrice daily	3 days	9
29	11	4	5 ml	Twice daily	5 days	1
30	12	4	1 tab	Thrice daily	3 days	9
31	12	5	Apply thin layer	Twice daily	7 days	1
32	12	20	1 tab	Once daily	30 days	30
33	12	11	1 tab	Twice daily	5 days	10
34	13	8	5 ml	Twice daily	5 days	1
35	13	1	5 ml	Twice daily	5 days	1
36	13	18	1 tab	Once at night	10 days	10
37	13	17	5 ml	Twice daily	5 days	1
38	14	1	1 tab	Once daily	30 days	30
39	14	2	5 ml	Twice daily	5 days	1
40	15	4	1 tab	Once at night	10 days	10
41	15	1	1 tab	Thrice daily	3 days	9
42	15	19	1 tab	Once at night	10 days	10
43	15	14	1 tab	Once daily	30 days	30
44	16	1	1 tab	Once at night	10 days	10
45	16	21	1 tab	Once at night	10 days	10
46	16	14	1 tab	Twice daily	5 days	10
47	16	15	1 tab	Once at night	10 days	10
48	17	11	5 ml	Twice daily	5 days	1
49	17	14	1 tab	Once at night	10 days	10
50	17	22	Apply thin layer	Twice daily	7 days	1
51	17	3	1 tab	Once daily	30 days	30
52	18	8	5 ml	Twice daily	5 days	1
53	18	4	1 tab	Once at night	10 days	10
54	18	21	1 tab	Once daily	30 days	30
55	18	3	1 tab	Once daily	30 days	30
56	19	15	5 ml	Twice daily	5 days	1
57	19	20	1 tab	Thrice daily	3 days	9
58	20	12	1 tab	Twice daily	5 days	10
59	20	14	Apply thin layer	Twice daily	7 days	1
60	21	6	1 tab	Once at night	10 days	10
61	21	16	Apply thin layer	Twice daily	7 days	1
62	21	21	1 tab	Once at night	10 days	10
63	21	4	1 tab	Thrice daily	3 days	9
64	22	11	1 tab	Once at night	10 days	10
65	22	14	1 tab	Once daily	30 days	30
66	22	2	1 tab	Twice daily	5 days	10
67	23	12	1 tab	Twice daily	5 days	10
68	23	17	1 tab	Thrice daily	3 days	9
69	23	8	1 tab	Thrice daily	3 days	9
70	24	7	1 tab	Once daily	30 days	30
71	24	16	Apply thin layer	Twice daily	7 days	1
72	24	18	1 tab	Once at night	10 days	10
73	25	2	1 tab	Thrice daily	3 days	9
74	25	10	5 ml	Twice daily	5 days	1
75	26	1	1 tab	Once at night	10 days	10
76	26	18	5 ml	Twice daily	5 days	1
77	26	14	1 tab	Once at night	10 days	10
78	26	11	5 ml	Twice daily	5 days	1
79	27	10	Apply thin layer	Twice daily	7 days	1
80	27	22	Apply thin layer	Twice daily	7 days	1
81	27	12	1 tab	Twice daily	5 days	10
82	28	21	1 tab	Twice daily	5 days	10
83	28	14	1 tab	Thrice daily	3 days	9
84	28	22	1 tab	Thrice daily	3 days	9
85	28	19	1 tab	Twice daily	5 days	10
86	29	1	1 tab	Twice daily	5 days	10
87	29	15	Apply thin layer	Twice daily	7 days	1
88	29	2	5 ml	Twice daily	5 days	1
89	30	4	5 ml	Twice daily	5 days	1
90	30	8	5 ml	Twice daily	5 days	1
91	31	20	1 tab	Once daily	30 days	30
92	31	19	5 ml	Twice daily	5 days	1
93	32	2	1 tab	Thrice daily	3 days	9
94	32	12	1 tab	Twice daily	5 days	10
95	33	1	5 ml	Twice daily	5 days	1
96	33	7	1 tab	Once daily	30 days	30
97	34	5	1 tab	Twice daily	5 days	10
98	34	18	1 tab	Twice daily	5 days	10
99	34	20	1 tab	Once at night	10 days	10
100	35	11	5 ml	Twice daily	5 days	1
101	35	14	1 tab	Once daily	30 days	30
102	35	10	Apply thin layer	Twice daily	7 days	1
103	35	5	1 tab	Once at night	10 days	10
104	36	2	5 ml	Twice daily	5 days	1
105	36	4	Apply thin layer	Twice daily	7 days	1
106	37	22	5 ml	Twice daily	5 days	1
107	37	14	1 tab	Twice daily	5 days	10
108	38	7	Apply thin layer	Twice daily	7 days	1
109	38	16	1 tab	Twice daily	5 days	10
110	38	18	5 ml	Twice daily	5 days	1
111	39	1	1 tab	Thrice daily	3 days	9
112	39	12	Apply thin layer	Twice daily	7 days	1
113	40	1	1 tab	Twice daily	5 days	10
114	40	21	1 tab	Twice daily	5 days	10
115	41	22	1 tab	Thrice daily	3 days	9
116	41	16	1 tab	Thrice daily	3 days	9
117	42	3	1 tab	Once daily	30 days	30
118	42	4	Apply thin layer	Twice daily	7 days	1
119	42	10	Apply thin layer	Twice daily	7 days	1
120	42	14	5 ml	Twice daily	5 days	1
121	43	22	1 tab	Once at night	10 days	10
122	43	4	Apply thin layer	Twice daily	7 days	1
123	43	18	Apply thin layer	Twice daily	7 days	1
124	44	21	5 ml	Twice daily	5 days	1
125	44	1	1 tab	Twice daily	5 days	10
126	44	8	1 tab	Once at night	10 days	10
127	45	1	5 ml	Twice daily	5 days	1
128	45	11	Apply thin layer	Twice daily	7 days	1
129	45	7	1 tab	Twice daily	5 days	10
130	45	16	1 tab	Once at night	10 days	10
131	46	21	Apply thin layer	Twice daily	7 days	1
132	46	8	1 tab	Once daily	30 days	30
133	46	7	Apply thin layer	Twice daily	7 days	1
134	46	17	1 tab	Twice daily	5 days	10
135	47	5	1 tab	Once at night	10 days	10
136	47	17	1 tab	Once daily	30 days	30
137	47	16	1 tab	Once daily	30 days	30
138	48	20	Apply thin layer	Twice daily	7 days	1
139	48	14	5 ml	Twice daily	5 days	1
140	49	8	Apply thin layer	Twice daily	7 days	1
141	49	12	1 tab	Once daily	30 days	30
142	50	16	5 ml	Twice daily	5 days	1
143	50	1	1 tab	Once daily	30 days	30
144	50	9	1 tab	Thrice daily	3 days	9
145	51	1	Apply thin layer	Twice daily	7 days	1
146	51	17	5 ml	Twice daily	5 days	1
147	51	19	5 ml	Twice daily	5 days	1
148	52	22	1 tab	Thrice daily	3 days	9
149	52	7	1 tab	Twice daily	5 days	10
150	52	6	1 tab	Once at night	10 days	10
151	52	12	1 tab	Once at night	10 days	10
152	53	4	5 ml	Twice daily	5 days	1
153	53	3	1 tab	Twice daily	5 days	10
154	53	16	Apply thin layer	Twice daily	7 days	1
155	54	4	1 tab	Twice daily	5 days	10
156	54	8	1 tab	Once at night	10 days	10
157	55	19	1 tab	Thrice daily	3 days	9
158	55	18	1 tab	Thrice daily	3 days	9
\.


--
-- Data for Name: prescriptions; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.prescriptions (id, appointment_id, doctor_id, patient_id, diagnosis, notes, created_at, updated_at) FROM stdin;
1	1	1	1	Stage 1 hypertension	Avoid oily and spicy food. Walk for 30 minutes every day.	2026-11-27 07:00:00+00	2026-12-07 06:12:00.198+00
2	2	5	1	Tension headache	Drink warm fluids and rest well. Review after 3 days if symptoms persist.	2026-12-03 07:00:00+00	2026-12-07 06:12:00.203+00
3	5	2	1	Telogen effluvium	Take medicines after meals. Return immediately if symptoms worsen.	2026-11-24 07:00:00+00	2026-12-07 06:12:00.359+00
4	10	7	4	Primary dysmenorrhea	Avoid oily and spicy food. Walk for 30 minutes every day.	2026-11-24 07:00:00+00	2026-12-07 06:12:00.361+00
5	12	7	6	Primary dysmenorrhea	Take medicines after meals. Return immediately if symptoms worsen.	2026-11-24 07:00:00+00	2026-12-07 06:12:00.362+00
6	14	10	6	Acute gastritis	Maintain a sleep schedule and stay hydrated. Follow up in two weeks.	2026-11-24 07:00:00+00	2026-12-07 06:12:00.363+00
7	18	2	5	Acne vulgaris	Drink warm fluids and rest well. Review after 3 days if symptoms persist.	2026-11-25 07:00:00+00	2026-12-07 06:12:00.364+00
8	20	9	2	Dyslipidemia	Drink warm fluids and rest well. Review after 3 days if symptoms persist.	2026-11-25 07:00:00+00	2026-12-07 06:12:00.366+00
9	21	11	8	Contact dermatitis	Take medicines after meals. Return immediately if symptoms worsen.	2026-11-25 07:00:00+00	2026-12-07 06:12:00.368+00
10	30	6	8	Migraine without aura	Drink warm fluids and rest well. Review after 3 days if symptoms persist.	2026-11-26 07:00:00+00	2026-12-07 06:12:00.369+00
11	32	6	2	Migraine without aura	Take medicines after meals. Return immediately if symptoms worsen.	2026-11-26 07:00:00+00	2026-12-07 06:12:00.37+00
12	34	10	8	Tension headache	Avoid oily and spicy food. Walk for 30 minutes every day.	2026-11-26 07:00:00+00	2026-12-07 06:12:00.371+00
13	42	8	1	Acute pharyngitis	Maintain a sleep schedule and stay hydrated. Follow up in two weeks.	2026-11-27 07:00:00+00	2026-12-07 06:12:00.373+00
14	47	10	7	Acute gastritis	Drink warm fluids and rest well. Review after 3 days if symptoms persist.	2026-11-27 07:00:00+00	2026-12-07 06:12:00.374+00
15	49	11	1	Acne vulgaris	Drink warm fluids and rest well. Review after 3 days if symptoms persist.	2026-11-27 07:00:00+00	2026-12-07 06:12:00.375+00
16	51	1	3	Non-cardiac chest pain	Maintain a sleep schedule and stay hydrated. Follow up in two weeks.	2026-11-28 07:00:00+00	2026-12-07 06:12:00.376+00
17	56	6	3	Migraine without aura	Maintain a sleep schedule and stay hydrated. Follow up in two weeks.	2026-11-28 07:00:00+00	2026-12-07 06:12:00.378+00
18	62	11	8	Contact dermatitis	Avoid oily and spicy food. Walk for 30 minutes every day.	2026-11-28 07:00:00+00	2026-12-07 06:12:00.379+00
19	66	1	4	Dyslipidemia	Maintain a sleep schedule and stay hydrated. Follow up in two weeks.	2026-11-29 07:00:00+00	2026-12-07 06:12:00.38+00
20	67	4	1	Early osteoarthritis of the knee	Take medicines after meals. Return immediately if symptoms worsen.	2026-11-29 07:00:00+00	2026-12-07 06:12:00.381+00
21	69	4	6	Early osteoarthritis of the knee	Take medicines after meals. Return immediately if symptoms worsen.	2026-11-29 07:00:00+00	2026-12-07 06:12:00.382+00
22	70	5	6	Tension headache	Avoid oily and spicy food. Walk for 30 minutes every day.	2026-11-29 07:00:00+00	2026-12-07 06:12:00.384+00
23	71	5	6	Tension headache	Maintain a sleep schedule and stay hydrated. Follow up in two weeks.	2026-11-29 07:00:00+00	2026-12-07 06:12:00.385+00
24	72	9	5	Stage 1 hypertension	Drink warm fluids and rest well. Review after 3 days if symptoms persist.	2026-11-29 07:00:00+00	2026-12-07 06:12:00.386+00
25	74	1	4	Dyslipidemia	Take medicines after meals. Return immediately if symptoms worsen.	2026-11-30 07:00:00+00	2026-12-07 06:12:00.387+00
26	76	2	5	Telogen effluvium	Maintain a sleep schedule and stay hydrated. Follow up in two weeks.	2026-11-30 07:00:00+00	2026-12-07 06:12:00.388+00
27	78	4	2	Mechanical low back pain	Take medicines after meals. Return immediately if symptoms worsen.	2026-11-30 07:00:00+00	2026-12-07 06:12:00.39+00
28	79	4	8	Grade 1 ankle sprain	Avoid oily and spicy food. Walk for 30 minutes every day.	2026-11-30 07:00:00+00	2026-12-07 06:12:00.391+00
29	81	6	8	Peripheral neuropathy	Maintain a sleep schedule and stay hydrated. Follow up in two weeks.	2026-11-30 07:00:00+00	2026-12-07 06:12:00.392+00
30	82	8	2	Allergic rhinitis	Maintain a sleep schedule and stay hydrated. Follow up in two weeks.	2026-11-30 07:00:00+00	2026-12-07 06:12:00.394+00
31	86	10	3	Tension headache	Maintain a sleep schedule and stay hydrated. Follow up in two weeks.	2026-11-30 07:00:00+00	2026-12-07 06:12:00.395+00
32	90	12	6	Early osteoarthritis of the knee	Avoid oily and spicy food. Walk for 30 minutes every day.	2026-11-30 07:00:00+00	2026-12-07 06:12:00.396+00
33	99	10	4	Acute gastritis	Avoid oily and spicy food. Walk for 30 minutes every day.	2026-12-01 07:00:00+00	2026-12-07 06:12:00.397+00
34	105	6	5	Migraine without aura	Drink warm fluids and rest well. Review after 3 days if symptoms persist.	2026-12-02 07:00:00+00	2026-12-07 06:12:00.398+00
35	106	7	6	Primary dysmenorrhea	Avoid oily and spicy food. Walk for 30 minutes every day.	2026-12-02 07:00:00+00	2026-12-07 06:12:00.4+00
36	107	7	7	Primary dysmenorrhea	Drink warm fluids and rest well. Review after 3 days if symptoms persist.	2026-12-02 07:00:00+00	2026-12-07 06:12:00.401+00
37	109	10	3	Viral fever	Maintain a sleep schedule and stay hydrated. Follow up in two weeks.	2026-12-02 07:00:00+00	2026-12-07 06:12:00.402+00
38	112	12	6	Grade 1 ankle sprain	Take medicines after meals. Return immediately if symptoms worsen.	2026-12-02 07:00:00+00	2026-12-07 06:12:00.403+00
39	113	12	7	Mechanical low back pain	Drink warm fluids and rest well. Review after 3 days if symptoms persist.	2026-12-02 07:00:00+00	2026-12-07 06:12:00.404+00
40	114	2	4	Contact dermatitis	Drink warm fluids and rest well. Review after 3 days if symptoms persist.	2026-12-03 07:00:00+00	2026-12-07 06:12:00.405+00
41	120	7	6	Primary dysmenorrhea	Take medicines after meals. Return immediately if symptoms worsen.	2026-12-03 07:00:00+00	2026-12-07 06:12:00.406+00
42	126	2	1	Contact dermatitis	Avoid oily and spicy food. Walk for 30 minutes every day.	2026-12-04 07:00:00+00	2026-12-07 06:12:00.407+00
43	127	5	4	Viral fever	Take medicines after meals. Return immediately if symptoms worsen.	2026-12-04 07:00:00+00	2026-12-07 06:12:00.408+00
44	128	7	5	Polycystic ovary syndrome	Drink warm fluids and rest well. Review after 3 days if symptoms persist.	2026-12-04 07:00:00+00	2026-12-07 06:12:00.409+00
45	129	8	4	Acute pharyngitis	Take medicines after meals. Return immediately if symptoms worsen.	2026-12-04 07:00:00+00	2026-12-07 06:12:00.411+00
46	130	8	6	Acute pharyngitis	Drink warm fluids and rest well. Review after 3 days if symptoms persist.	2026-12-04 07:00:00+00	2026-12-07 06:12:00.412+00
47	135	11	1	Contact dermatitis	Maintain a sleep schedule and stay hydrated. Follow up in two weeks.	2026-12-04 07:00:00+00	2026-12-07 06:12:00.414+00
48	137	1	1	Dyslipidemia	Avoid oily and spicy food. Walk for 30 minutes every day.	2026-12-05 07:00:00+00	2026-12-07 06:12:00.415+00
49	140	5	5	Viral fever	Drink warm fluids and rest well. Review after 3 days if symptoms persist.	2026-12-05 07:00:00+00	2026-12-07 06:12:00.416+00
50	142	6	1	Migraine without aura	Maintain a sleep schedule and stay hydrated. Follow up in two weeks.	2026-12-05 07:00:00+00	2026-12-07 06:12:00.418+00
51	143	8	1	Sinusitis	Avoid oily and spicy food. Walk for 30 minutes every day.	2026-12-05 07:00:00+00	2026-12-07 06:12:00.419+00
52	148	1	3	Non-cardiac chest pain	Avoid oily and spicy food. Walk for 30 minutes every day.	2026-12-06 07:00:00+00	2026-12-07 06:12:00.42+00
53	152	9	2	Stage 1 hypertension	Maintain a sleep schedule and stay hydrated. Follow up in two weeks.	2026-12-06 07:00:00+00	2026-12-07 06:12:00.421+00
54	153	11	7	Contact dermatitis	Maintain a sleep schedule and stay hydrated. Follow up in two weeks.	2026-12-06 07:00:00+00	2026-12-07 06:12:00.422+00
55	155	1	2	Non-cardiac chest pain	Drink warm fluids and rest well. Review after 3 days if symptoms persist.	2026-12-07 07:00:00+00	2026-12-07 06:12:00.423+00
\.


--
-- Data for Name: refresh_tokens; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.refresh_tokens (id, user_id, token_hash, expires_at, revoked_at, created_at) FROM stdin;
1	15	03979304b441a31f4b0e050288598beebd5e9c17343a6c4d8e9738cf93886751	2026-12-14 06:12:04.391+00	\N	2026-12-07 06:12:04.392+00
2	3	c889c9de0bca73e38f749175e501b3d600e2f41a3b889502eb3a556957c7a950	2026-12-14 06:12:32.193+00	\N	2026-12-07 06:12:32.194+00
3	2	5d21c4df55be30396bcc72656a2c9c2d04c868f48ec5ed69a39bd2d5ab88b052	2026-12-14 06:12:43.145+00	\N	2026-12-07 06:12:43.146+00
4	1	378f1e46cc12d96c39ebce46e283d201e411b638cbfb40b58ce3ab6aab5bd1b8	2026-12-14 06:12:51.355+00	\N	2026-12-07 06:12:51.356+00
\.


--
-- Data for Name: reviews; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) FROM stdin;
1	1	1	1	5	On time and to the point. Treatment worked well.	2026-11-27 20:00:00+00
2	5	1	2	5	Very thorough consultation, felt reassured.	2026-12-03 20:00:00+00
3	2	1	5	4	Good experience overall, the wait was short.	2026-11-24 20:00:00+00
4	2	4	6	5	On time and to the point. Treatment worked well.	2026-11-24 20:00:00+00
5	5	8	9	5	Good experience overall, the wait was short.	2026-11-24 20:00:00+00
6	7	4	10	4	Very thorough consultation, felt reassured.	2026-11-24 20:00:00+00
7	7	7	11	5	Very thorough consultation, felt reassured.	2026-11-24 20:00:00+00
8	7	6	12	4	Listened patiently and explained everything clearly.	2026-11-24 20:00:00+00
9	10	3	13	5	Good experience overall, the wait was short.	2026-11-24 20:00:00+00
10	10	6	14	5	Explained the medicines and side effects in detail.	2026-11-24 20:00:00+00
11	12	8	16	4	Good experience overall, the wait was short.	2026-11-24 20:00:00+00
12	9	5	19	4	Listened patiently and explained everything clearly.	2026-11-25 20:00:00+00
13	9	2	20	5	Explained the medicines and side effects in detail.	2026-11-25 20:00:00+00
14	11	8	21	4	Good experience overall, the wait was short.	2026-11-25 20:00:00+00
15	11	3	22	5	Good experience overall, the wait was short.	2026-11-25 20:00:00+00
16	12	2	23	5	Friendly and professional. Would recommend.	2026-11-25 20:00:00+00
17	12	2	24	3	On time and to the point. Treatment worked well.	2026-11-25 20:00:00+00
18	3	8	27	5	On time and to the point. Treatment worked well.	2026-11-26 20:00:00+00
19	3	5	28	5	Listened patiently and explained everything clearly.	2026-11-26 20:00:00+00
20	6	8	30	5	Explained the medicines and side effects in detail.	2026-11-26 20:00:00+00
21	6	4	31	5	Very thorough consultation, felt reassured.	2026-11-26 20:00:00+00
22	10	8	34	4	On time and to the point. Treatment worked well.	2026-11-26 20:00:00+00
23	11	3	35	5	Very thorough consultation, felt reassured.	2026-11-26 20:00:00+00
24	2	3	37	5	Listened patiently and explained everything clearly.	2026-11-27 20:00:00+00
25	2	2	39	5	Very thorough consultation, felt reassured.	2026-11-27 20:00:00+00
26	6	3	41	5	On time and to the point. Treatment worked well.	2026-11-27 20:00:00+00
27	8	1	42	5	Listened patiently and explained everything clearly.	2026-11-27 20:00:00+00
28	9	2	45	4	On time and to the point. Treatment worked well.	2026-11-27 20:00:00+00
29	10	4	46	5	Explained the medicines and side effects in detail.	2026-11-27 20:00:00+00
30	10	7	47	4	Good experience overall, the wait was short.	2026-11-27 20:00:00+00
31	11	4	50	5	On time and to the point. Treatment worked well.	2026-11-27 20:00:00+00
32	1	3	51	5	Good experience overall, the wait was short.	2026-11-28 20:00:00+00
33	2	3	54	5	Good experience overall, the wait was short.	2026-11-28 20:00:00+00
34	6	3	56	4	Very thorough consultation, felt reassured.	2026-11-28 20:00:00+00
35	8	6	60	5	Explained the medicines and side effects in detail.	2026-11-28 20:00:00+00
36	11	5	63	4	Very thorough consultation, felt reassured.	2026-11-28 20:00:00+00
37	1	4	64	4	Very thorough consultation, felt reassured.	2026-11-29 20:00:00+00
38	4	1	67	5	Explained the medicines and side effects in detail.	2026-11-29 20:00:00+00
39	4	6	69	5	Very thorough consultation, felt reassured.	2026-11-29 20:00:00+00
40	9	5	72	4	Good experience overall, the wait was short.	2026-11-29 20:00:00+00
41	11	2	73	5	Good experience overall, the wait was short.	2026-11-29 20:00:00+00
42	1	4	74	5	On time and to the point. Treatment worked well.	2026-11-30 20:00:00+00
43	1	3	75	5	Explained the medicines and side effects in detail.	2026-11-30 20:00:00+00
44	2	5	76	5	Explained the medicines and side effects in detail.	2026-11-30 20:00:00+00
45	6	8	81	5	Friendly and professional. Would recommend.	2026-11-30 20:00:00+00
46	8	2	82	5	Friendly and professional. Would recommend.	2026-11-30 20:00:00+00
47	10	3	86	5	Very thorough consultation, felt reassured.	2026-11-30 20:00:00+00
48	11	6	88	5	On time and to the point. Treatment worked well.	2026-11-30 20:00:00+00
49	11	1	89	5	Listened patiently and explained everything clearly.	2026-11-30 20:00:00+00
50	1	5	94	5	Very thorough consultation, felt reassured.	2026-12-01 20:00:00+00
51	2	8	96	4	Explained the medicines and side effects in detail.	2026-12-01 20:00:00+00
52	8	4	98	5	Good experience overall, the wait was short.	2026-12-01 20:00:00+00
53	10	4	99	5	Very thorough consultation, felt reassured.	2026-12-01 20:00:00+00
54	3	8	101	5	Very thorough consultation, felt reassured.	2026-12-02 20:00:00+00
55	7	7	107	5	Listened patiently and explained everything clearly.	2026-12-02 20:00:00+00
56	8	1	108	5	Friendly and professional. Would recommend.	2026-12-02 20:00:00+00
57	12	7	113	5	On time and to the point. Treatment worked well.	2026-12-02 20:00:00+00
58	2	1	115	4	Friendly and professional. Would recommend.	2026-12-03 20:00:00+00
59	2	8	116	5	Very thorough consultation, felt reassured.	2026-12-03 20:00:00+00
60	7	6	120	5	Very thorough consultation, felt reassured.	2026-12-03 20:00:00+00
61	8	2	122	5	Listened patiently and explained everything clearly.	2026-12-03 20:00:00+00
62	8	4	129	5	On time and to the point. Treatment worked well.	2026-12-04 20:00:00+00
63	8	6	130	5	Explained the medicines and side effects in detail.	2026-12-04 20:00:00+00
64	1	1	137	4	Listened patiently and explained everything clearly.	2026-12-05 20:00:00+00
65	5	2	138	3	Very thorough consultation, felt reassured.	2026-12-05 20:00:00+00
66	1	3	147	5	Good experience overall, the wait was short.	2026-12-06 20:00:00+00
67	1	3	148	5	On time and to the point. Treatment worked well.	2026-12-06 20:00:00+00
68	5	1	150	5	Explained the medicines and side effects in detail.	2026-12-06 20:00:00+00
69	9	7	151	5	Very thorough consultation, felt reassured.	2026-12-06 20:00:00+00
70	9	2	152	5	Friendly and professional. Would recommend.	2026-12-06 20:00:00+00
\.


--
-- Data for Name: specializations; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.specializations (id, name, department, symptoms) FROM stdin;
1	Cardiologist	Cardiology	chest pain, palpitations, high blood pressure, bp, heart, breathlessness, cholesterol
2	Dermatologist	Dermatology	acne, rash, skin, itching, hair fall, eczema, pigmentation
3	Pediatrician	Pediatrics	child fever, vaccination, baby, growth, child cough, newborn
4	Orthopedic	Orthopedics	back pain, joint pain, fracture, knee pain, sprain, arthritis, neck pain
5	General Physician	General Medicine	fever, cold, cough, headache, fatigue, flu, body ache, stomach ache, diabetes, weakness
6	Neurologist	Neurology	migraine, seizure, numbness, dizziness, memory loss, tremor, vertigo
7	Gynecologist	Gynecology	pregnancy, period pain, pcos, menopause, irregular periods
8	ENT Specialist	ENT	ear pain, sore throat, sinus, hearing loss, tonsils, blocked nose
\.


--
-- Data for Name: users; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.users (id, name, email, password_hash, phone, role, is_active, created_at, updated_at) FROM stdin;
1	Aditi Kapoor	admin@medicare.in	$2b$10$nHmXVTMcPibiizmRcEkegeniXFVuiQCy.Il/GMcU2p6kLijUrXhbG	9800000001	ADMIN	t	2026-10-08 04:30:00+00	2026-12-07 06:12:00.145+00
2	Manoj Pharma	pharma@medicare.in	$2b$10$6Jmc3LddBNKIbUtDj8bk1OK//bNUeV5KAwtLTcG.cKKptTprBx.nu	9800000002	PHARMACIST	t	2026-10-13 04:30:00+00	2026-12-07 06:12:00.15+00
3	Dr. Ananya Rao	dr.rao@medicare.in	$2b$10$uDh2pWJ0.kvNFlKNPFZAhOrliacWW0RCzEye984MQkNMrQygYLEpe	9810000001	DOCTOR	t	2026-10-18 04:30:00+00	2026-12-07 06:12:00.151+00
4	Dr. Vikram Khan	dr.khan@medicare.in	$2b$10$uDh2pWJ0.kvNFlKNPFZAhOrliacWW0RCzEye984MQkNMrQygYLEpe	9810000002	DOCTOR	t	2026-10-18 04:30:00+00	2026-12-07 06:12:00.16+00
5	Dr. Meera Iyer	dr.iyer@medicare.in	$2b$10$uDh2pWJ0.kvNFlKNPFZAhOrliacWW0RCzEye984MQkNMrQygYLEpe	9810000003	DOCTOR	t	2026-10-18 04:30:00+00	2026-12-07 06:12:00.162+00
6	Dr. Arjun Nair	dr.nair@medicare.in	$2b$10$uDh2pWJ0.kvNFlKNPFZAhOrliacWW0RCzEye984MQkNMrQygYLEpe	9810000004	DOCTOR	t	2026-10-18 04:30:00+00	2026-12-07 06:12:00.164+00
7	Dr. Kavya Shah	dr.shah@medicare.in	$2b$10$uDh2pWJ0.kvNFlKNPFZAhOrliacWW0RCzEye984MQkNMrQygYLEpe	9810000005	DOCTOR	t	2026-10-18 04:30:00+00	2026-12-07 06:12:00.165+00
8	Dr. Rohit Das	dr.das@medicare.in	$2b$10$uDh2pWJ0.kvNFlKNPFZAhOrliacWW0RCzEye984MQkNMrQygYLEpe	9810000006	DOCTOR	t	2026-10-18 04:30:00+00	2026-12-07 06:12:00.167+00
9	Dr. Sana Qureshi	dr.qureshi@medicare.in	$2b$10$uDh2pWJ0.kvNFlKNPFZAhOrliacWW0RCzEye984MQkNMrQygYLEpe	9810000007	DOCTOR	t	2026-10-18 04:30:00+00	2026-12-07 06:12:00.169+00
10	Dr. Nikhil Verma	dr.verma@medicare.in	$2b$10$uDh2pWJ0.kvNFlKNPFZAhOrliacWW0RCzEye984MQkNMrQygYLEpe	9810000008	DOCTOR	t	2026-10-18 04:30:00+00	2026-12-07 06:12:00.171+00
11	Dr. Farah Ali	dr.ali@medicare.in	$2b$10$uDh2pWJ0.kvNFlKNPFZAhOrliacWW0RCzEye984MQkNMrQygYLEpe	9810000009	DOCTOR	t	2026-10-18 04:30:00+00	2026-12-07 06:12:00.172+00
12	Dr. Suresh Menon	dr.menon@medicare.in	$2b$10$uDh2pWJ0.kvNFlKNPFZAhOrliacWW0RCzEye984MQkNMrQygYLEpe	9810000010	DOCTOR	t	2026-10-18 04:30:00+00	2026-12-07 06:12:00.174+00
13	Dr. Tanvi Kulkarni	dr.kulkarni@medicare.in	$2b$10$uDh2pWJ0.kvNFlKNPFZAhOrliacWW0RCzEye984MQkNMrQygYLEpe	9810000011	DOCTOR	t	2026-10-18 04:30:00+00	2026-12-07 06:12:00.176+00
14	Dr. Imran Sheikh	dr.sheikh@medicare.in	$2b$10$uDh2pWJ0.kvNFlKNPFZAhOrliacWW0RCzEye984MQkNMrQygYLEpe	9810000012	DOCTOR	t	2026-10-18 04:30:00+00	2026-12-07 06:12:00.177+00
15	Priya Patel	priya@medicare.in	$2b$10$XT2YKxNUNIFu5NeyPlCprOW/TympuL4MjuNG8vo0PPdDciDgS7V.K	9820000001	PATIENT	t	2026-10-28 04:30:00+00	2026-12-07 06:12:00.179+00
16	Aarav Sharma	aarav.sharma@example.com	$2b$10$XT2YKxNUNIFu5NeyPlCprOW/TympuL4MjuNG8vo0PPdDciDgS7V.K	9820000002	PATIENT	t	2026-11-01 04:30:00+00	2026-12-07 06:12:00.18+00
17	Rohan Mehta	rohan.mehta@example.com	$2b$10$XT2YKxNUNIFu5NeyPlCprOW/TympuL4MjuNG8vo0PPdDciDgS7V.K	9820000003	PATIENT	t	2026-11-07 04:30:00+00	2026-12-07 06:12:00.181+00
18	Sneha Reddy	sneha.reddy@example.com	$2b$10$XT2YKxNUNIFu5NeyPlCprOW/TympuL4MjuNG8vo0PPdDciDgS7V.K	9820000004	PATIENT	t	2026-11-13 04:30:00+00	2026-12-07 06:12:00.182+00
19	Kabir Singh	kabir.singh@example.com	$2b$10$XT2YKxNUNIFu5NeyPlCprOW/TympuL4MjuNG8vo0PPdDciDgS7V.K	9820000005	PATIENT	t	2026-11-19 04:30:00+00	2026-12-07 06:12:00.184+00
20	Ishita Bose	ishita.bose@example.com	$2b$10$XT2YKxNUNIFu5NeyPlCprOW/TympuL4MjuNG8vo0PPdDciDgS7V.K	9820000006	PATIENT	t	2026-12-02 04:30:00+00	2026-12-07 06:12:00.185+00
21	Dev Malhotra	dev.malhotra@example.com	$2b$10$XT2YKxNUNIFu5NeyPlCprOW/TympuL4MjuNG8vo0PPdDciDgS7V.K	9820000007	PATIENT	t	2026-12-04 04:30:00+00	2026-12-07 06:12:00.186+00
22	Nandini Pillai	nandini.pillai@example.com	$2b$10$XT2YKxNUNIFu5NeyPlCprOW/TympuL4MjuNG8vo0PPdDciDgS7V.K	9820000008	PATIENT	t	2026-12-06 04:30:00+00	2026-12-07 06:12:00.187+00
\.


--
-- Name: appointments_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.appointments_id_seq', 197, true);


--
-- Name: doctors_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.doctors_id_seq', 12, true);


--
-- Name: lab_bookings_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.lab_bookings_id_seq', 6, true);


--
-- Name: lab_tests_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.lab_tests_id_seq', 8, true);


--
-- Name: medicines_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.medicines_id_seq', 22, true);


--
-- Name: notifications_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.notifications_id_seq', 5, true);


--
-- Name: order_items_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.order_items_id_seq', 29, true);


--
-- Name: orders_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.orders_id_seq', 11, true);


--
-- Name: patients_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.patients_id_seq', 8, true);


--
-- Name: prescription_items_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.prescription_items_id_seq', 158, true);


--
-- Name: prescriptions_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.prescriptions_id_seq', 55, true);


--
-- Name: refresh_tokens_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.refresh_tokens_id_seq', 4, true);


--
-- Name: reviews_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.reviews_id_seq', 70, true);


--
-- Name: specializations_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.specializations_id_seq', 8, true);


--
-- Name: users_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.users_id_seq', 22, true);


--
-- Name: _prisma_migrations _prisma_migrations_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public._prisma_migrations
    ADD CONSTRAINT _prisma_migrations_pkey PRIMARY KEY (id);


--
-- Name: appointments appointments_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.appointments
    ADD CONSTRAINT appointments_pkey PRIMARY KEY (id);


--
-- Name: doctors doctors_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.doctors
    ADD CONSTRAINT doctors_pkey PRIMARY KEY (id);


--
-- Name: lab_bookings lab_bookings_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.lab_bookings
    ADD CONSTRAINT lab_bookings_pkey PRIMARY KEY (id);


--
-- Name: lab_tests lab_tests_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.lab_tests
    ADD CONSTRAINT lab_tests_pkey PRIMARY KEY (id);


--
-- Name: medicines medicines_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.medicines
    ADD CONSTRAINT medicines_pkey PRIMARY KEY (id);


--
-- Name: notifications notifications_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.notifications
    ADD CONSTRAINT notifications_pkey PRIMARY KEY (id);


--
-- Name: order_items order_items_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.order_items
    ADD CONSTRAINT order_items_pkey PRIMARY KEY (id);


--
-- Name: orders orders_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.orders
    ADD CONSTRAINT orders_pkey PRIMARY KEY (id);


--
-- Name: patients patients_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.patients
    ADD CONSTRAINT patients_pkey PRIMARY KEY (id);


--
-- Name: prescription_items prescription_items_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.prescription_items
    ADD CONSTRAINT prescription_items_pkey PRIMARY KEY (id);


--
-- Name: prescriptions prescriptions_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.prescriptions
    ADD CONSTRAINT prescriptions_pkey PRIMARY KEY (id);


--
-- Name: refresh_tokens refresh_tokens_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.refresh_tokens
    ADD CONSTRAINT refresh_tokens_pkey PRIMARY KEY (id);


--
-- Name: reviews reviews_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.reviews
    ADD CONSTRAINT reviews_pkey PRIMARY KEY (id);


--
-- Name: specializations specializations_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.specializations
    ADD CONSTRAINT specializations_pkey PRIMARY KEY (id);


--
-- Name: users users_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_pkey PRIMARY KEY (id);


--
-- Name: appointments_appointment_date_status_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX appointments_appointment_date_status_idx ON public.appointments USING btree (appointment_date, status);


--
-- Name: appointments_doctor_id_appointment_date_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX appointments_doctor_id_appointment_date_idx ON public.appointments USING btree (doctor_id, appointment_date);


--
-- Name: appointments_doctor_slot_active_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX appointments_doctor_slot_active_key ON public.appointments USING btree (doctor_id, appointment_date, slot_time) WHERE (status <> 'CANCELLED'::public."AppointmentStatus");


--
-- Name: appointments_patient_id_appointment_date_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX appointments_patient_id_appointment_date_idx ON public.appointments USING btree (patient_id, appointment_date);


--
-- Name: appointments_patient_slot_active_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX appointments_patient_slot_active_key ON public.appointments USING btree (patient_id, appointment_date, slot_time) WHERE (status <> 'CANCELLED'::public."AppointmentStatus");


--
-- Name: doctors_consultation_fee_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX doctors_consultation_fee_idx ON public.doctors USING btree (consultation_fee);


--
-- Name: doctors_is_available_rating_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX doctors_is_available_rating_idx ON public.doctors USING btree (is_available, rating);


--
-- Name: doctors_specialization_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX doctors_specialization_idx ON public.doctors USING btree (specialization);


--
-- Name: doctors_user_id_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX doctors_user_id_key ON public.doctors USING btree (user_id);


--
-- Name: lab_bookings_ordered_by_doctor_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX lab_bookings_ordered_by_doctor_id_idx ON public.lab_bookings USING btree (ordered_by_doctor_id);


--
-- Name: lab_bookings_patient_id_created_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX lab_bookings_patient_id_created_at_idx ON public.lab_bookings USING btree (patient_id, created_at);


--
-- Name: lab_bookings_status_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX lab_bookings_status_idx ON public.lab_bookings USING btree (status);


--
-- Name: lab_tests_name_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX lab_tests_name_key ON public.lab_tests USING btree (name);


--
-- Name: medicines_category_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX medicines_category_idx ON public.medicines USING btree (category);


--
-- Name: medicines_expiry_date_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX medicines_expiry_date_idx ON public.medicines USING btree (expiry_date);


--
-- Name: medicines_is_active_stock_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX medicines_is_active_stock_idx ON public.medicines USING btree (is_active, stock);


--
-- Name: medicines_name_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX medicines_name_key ON public.medicines USING btree (name);


--
-- Name: medicines_name_lower_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX medicines_name_lower_idx ON public.medicines USING btree (lower((name)::text));


--
-- Name: notifications_user_id_is_read_created_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX notifications_user_id_is_read_created_at_idx ON public.notifications USING btree (user_id, is_read, created_at);


--
-- Name: order_items_medicine_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX order_items_medicine_id_idx ON public.order_items USING btree (medicine_id);


--
-- Name: order_items_order_id_medicine_id_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX order_items_order_id_medicine_id_key ON public.order_items USING btree (order_id, medicine_id);


--
-- Name: orders_patient_id_created_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX orders_patient_id_created_at_idx ON public.orders USING btree (patient_id, created_at);


--
-- Name: orders_status_created_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX orders_status_created_at_idx ON public.orders USING btree (status, created_at);


--
-- Name: patients_user_id_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX patients_user_id_key ON public.patients USING btree (user_id);


--
-- Name: prescription_items_medicine_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX prescription_items_medicine_id_idx ON public.prescription_items USING btree (medicine_id);


--
-- Name: prescription_items_prescription_id_medicine_id_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX prescription_items_prescription_id_medicine_id_key ON public.prescription_items USING btree (prescription_id, medicine_id);


--
-- Name: prescriptions_appointment_id_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX prescriptions_appointment_id_key ON public.prescriptions USING btree (appointment_id);


--
-- Name: prescriptions_doctor_id_created_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX prescriptions_doctor_id_created_at_idx ON public.prescriptions USING btree (doctor_id, created_at);


--
-- Name: prescriptions_patient_id_created_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX prescriptions_patient_id_created_at_idx ON public.prescriptions USING btree (patient_id, created_at);


--
-- Name: refresh_tokens_token_hash_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX refresh_tokens_token_hash_key ON public.refresh_tokens USING btree (token_hash);


--
-- Name: refresh_tokens_user_id_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX refresh_tokens_user_id_idx ON public.refresh_tokens USING btree (user_id);


--
-- Name: reviews_appointment_id_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX reviews_appointment_id_key ON public.reviews USING btree (appointment_id);


--
-- Name: reviews_doctor_id_created_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX reviews_doctor_id_created_at_idx ON public.reviews USING btree (doctor_id, created_at);


--
-- Name: specializations_name_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX specializations_name_key ON public.specializations USING btree (name);


--
-- Name: users_created_at_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX users_created_at_idx ON public.users USING btree (created_at);


--
-- Name: users_email_key; Type: INDEX; Schema: public; Owner: -
--

CREATE UNIQUE INDEX users_email_key ON public.users USING btree (email);


--
-- Name: users_name_lower_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX users_name_lower_idx ON public.users USING btree (lower((name)::text));


--
-- Name: users_role_is_active_idx; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX users_role_is_active_idx ON public.users USING btree (role, is_active);


--
-- Name: appointments appointments_doctor_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.appointments
    ADD CONSTRAINT appointments_doctor_id_fkey FOREIGN KEY (doctor_id) REFERENCES public.doctors(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: appointments appointments_patient_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.appointments
    ADD CONSTRAINT appointments_patient_id_fkey FOREIGN KEY (patient_id) REFERENCES public.patients(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: doctors doctors_specialization_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.doctors
    ADD CONSTRAINT doctors_specialization_fkey FOREIGN KEY (specialization) REFERENCES public.specializations(name) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: doctors doctors_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.doctors
    ADD CONSTRAINT doctors_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: lab_bookings lab_bookings_lab_test_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.lab_bookings
    ADD CONSTRAINT lab_bookings_lab_test_id_fkey FOREIGN KEY (lab_test_id) REFERENCES public.lab_tests(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: lab_bookings lab_bookings_ordered_by_doctor_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.lab_bookings
    ADD CONSTRAINT lab_bookings_ordered_by_doctor_id_fkey FOREIGN KEY (ordered_by_doctor_id) REFERENCES public.doctors(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: lab_bookings lab_bookings_patient_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.lab_bookings
    ADD CONSTRAINT lab_bookings_patient_id_fkey FOREIGN KEY (patient_id) REFERENCES public.patients(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: lab_bookings lab_bookings_prescription_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.lab_bookings
    ADD CONSTRAINT lab_bookings_prescription_id_fkey FOREIGN KEY (prescription_id) REFERENCES public.prescriptions(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: notifications notifications_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.notifications
    ADD CONSTRAINT notifications_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: order_items order_items_medicine_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.order_items
    ADD CONSTRAINT order_items_medicine_id_fkey FOREIGN KEY (medicine_id) REFERENCES public.medicines(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: order_items order_items_order_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.order_items
    ADD CONSTRAINT order_items_order_id_fkey FOREIGN KEY (order_id) REFERENCES public.orders(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: orders orders_patient_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.orders
    ADD CONSTRAINT orders_patient_id_fkey FOREIGN KEY (patient_id) REFERENCES public.patients(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: orders orders_prescription_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.orders
    ADD CONSTRAINT orders_prescription_id_fkey FOREIGN KEY (prescription_id) REFERENCES public.prescriptions(id) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: patients patients_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.patients
    ADD CONSTRAINT patients_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: prescription_items prescription_items_medicine_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.prescription_items
    ADD CONSTRAINT prescription_items_medicine_id_fkey FOREIGN KEY (medicine_id) REFERENCES public.medicines(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: prescription_items prescription_items_prescription_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.prescription_items
    ADD CONSTRAINT prescription_items_prescription_id_fkey FOREIGN KEY (prescription_id) REFERENCES public.prescriptions(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: prescriptions prescriptions_appointment_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.prescriptions
    ADD CONSTRAINT prescriptions_appointment_id_fkey FOREIGN KEY (appointment_id) REFERENCES public.appointments(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: prescriptions prescriptions_doctor_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.prescriptions
    ADD CONSTRAINT prescriptions_doctor_id_fkey FOREIGN KEY (doctor_id) REFERENCES public.doctors(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: prescriptions prescriptions_patient_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.prescriptions
    ADD CONSTRAINT prescriptions_patient_id_fkey FOREIGN KEY (patient_id) REFERENCES public.patients(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: refresh_tokens refresh_tokens_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.refresh_tokens
    ADD CONSTRAINT refresh_tokens_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: reviews reviews_appointment_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.reviews
    ADD CONSTRAINT reviews_appointment_id_fkey FOREIGN KEY (appointment_id) REFERENCES public.appointments(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: reviews reviews_doctor_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.reviews
    ADD CONSTRAINT reviews_doctor_id_fkey FOREIGN KEY (doctor_id) REFERENCES public.doctors(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: reviews reviews_patient_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.reviews
    ADD CONSTRAINT reviews_patient_id_fkey FOREIGN KEY (patient_id) REFERENCES public.patients(id) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- PostgreSQL database dump complete
--


