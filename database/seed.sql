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

--
-- Data for Name: _prisma_migrations; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public._prisma_migrations (id, checksum, finished_at, migration_name, logs, rolled_back_at, started_at, applied_steps_count) VALUES ('202678d2-d09f-427a-aaa9-32fbdfa5f80f', '81034ca3a2b52ca4dc85e5d2386a26148845d61e35c4aa3caf2d7ca4e79d2260', '2026-12-07 05:24:51.81773+00', '20261207050557_init', NULL, NULL, '2026-12-07 05:24:51.774759+00', 1);
INSERT INTO public._prisma_migrations (id, checksum, finished_at, migration_name, logs, rolled_back_at, started_at, applied_steps_count) VALUES ('9ccbd1c3-e8c8-4abb-94b6-1e84de392dcf', '0b5d07f59af3f5b501a37bcc0b1ebf3b9b391650ad4566dff28f0ca137c9d16d', '2026-12-07 05:24:51.823942+00', '20261207050600_integrity_constraints', NULL, NULL, '2026-12-07 05:24:51.81829+00', 1);


--
-- Data for Name: specializations; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.specializations (id, name, department, symptoms) VALUES (1, 'Cardiologist', 'Cardiology', 'chest pain, palpitations, high blood pressure, bp, heart, breathlessness, cholesterol');
INSERT INTO public.specializations (id, name, department, symptoms) VALUES (2, 'Dermatologist', 'Dermatology', 'acne, rash, skin, itching, hair fall, eczema, pigmentation');
INSERT INTO public.specializations (id, name, department, symptoms) VALUES (3, 'Pediatrician', 'Pediatrics', 'child fever, vaccination, baby, growth, child cough, newborn');
INSERT INTO public.specializations (id, name, department, symptoms) VALUES (4, 'Orthopedic', 'Orthopedics', 'back pain, joint pain, fracture, knee pain, sprain, arthritis, neck pain');
INSERT INTO public.specializations (id, name, department, symptoms) VALUES (5, 'General Physician', 'General Medicine', 'fever, cold, cough, headache, fatigue, flu, body ache, stomach ache, diabetes, weakness');
INSERT INTO public.specializations (id, name, department, symptoms) VALUES (6, 'Neurologist', 'Neurology', 'migraine, seizure, numbness, dizziness, memory loss, tremor, vertigo');
INSERT INTO public.specializations (id, name, department, symptoms) VALUES (7, 'Gynecologist', 'Gynecology', 'pregnancy, period pain, pcos, menopause, irregular periods');
INSERT INTO public.specializations (id, name, department, symptoms) VALUES (8, 'ENT Specialist', 'ENT', 'ear pain, sore throat, sinus, hearing loss, tonsils, blocked nose');


--
-- Data for Name: users; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.users (id, name, email, password_hash, phone, role, is_active, created_at, updated_at) VALUES (1, 'Aditi Kapoor', 'admin@medicare.in', '$2b$10$nHmXVTMcPibiizmRcEkegeniXFVuiQCy.Il/GMcU2p6kLijUrXhbG', '9800000001', 'ADMIN', true, '2026-10-08 04:30:00+00', '2026-12-07 06:12:00.145+00');
INSERT INTO public.users (id, name, email, password_hash, phone, role, is_active, created_at, updated_at) VALUES (2, 'Manoj Pharma', 'pharma@medicare.in', '$2b$10$6Jmc3LddBNKIbUtDj8bk1OK//bNUeV5KAwtLTcG.cKKptTprBx.nu', '9800000002', 'PHARMACIST', true, '2026-10-13 04:30:00+00', '2026-12-07 06:12:00.15+00');
INSERT INTO public.users (id, name, email, password_hash, phone, role, is_active, created_at, updated_at) VALUES (3, 'Dr. Ananya Rao', 'dr.rao@medicare.in', '$2b$10$uDh2pWJ0.kvNFlKNPFZAhOrliacWW0RCzEye984MQkNMrQygYLEpe', '9810000001', 'DOCTOR', true, '2026-10-18 04:30:00+00', '2026-12-07 06:12:00.151+00');
INSERT INTO public.users (id, name, email, password_hash, phone, role, is_active, created_at, updated_at) VALUES (4, 'Dr. Vikram Khan', 'dr.khan@medicare.in', '$2b$10$uDh2pWJ0.kvNFlKNPFZAhOrliacWW0RCzEye984MQkNMrQygYLEpe', '9810000002', 'DOCTOR', true, '2026-10-18 04:30:00+00', '2026-12-07 06:12:00.16+00');
INSERT INTO public.users (id, name, email, password_hash, phone, role, is_active, created_at, updated_at) VALUES (5, 'Dr. Meera Iyer', 'dr.iyer@medicare.in', '$2b$10$uDh2pWJ0.kvNFlKNPFZAhOrliacWW0RCzEye984MQkNMrQygYLEpe', '9810000003', 'DOCTOR', true, '2026-10-18 04:30:00+00', '2026-12-07 06:12:00.162+00');
INSERT INTO public.users (id, name, email, password_hash, phone, role, is_active, created_at, updated_at) VALUES (6, 'Dr. Arjun Nair', 'dr.nair@medicare.in', '$2b$10$uDh2pWJ0.kvNFlKNPFZAhOrliacWW0RCzEye984MQkNMrQygYLEpe', '9810000004', 'DOCTOR', true, '2026-10-18 04:30:00+00', '2026-12-07 06:12:00.164+00');
INSERT INTO public.users (id, name, email, password_hash, phone, role, is_active, created_at, updated_at) VALUES (7, 'Dr. Kavya Shah', 'dr.shah@medicare.in', '$2b$10$uDh2pWJ0.kvNFlKNPFZAhOrliacWW0RCzEye984MQkNMrQygYLEpe', '9810000005', 'DOCTOR', true, '2026-10-18 04:30:00+00', '2026-12-07 06:12:00.165+00');
INSERT INTO public.users (id, name, email, password_hash, phone, role, is_active, created_at, updated_at) VALUES (8, 'Dr. Rohit Das', 'dr.das@medicare.in', '$2b$10$uDh2pWJ0.kvNFlKNPFZAhOrliacWW0RCzEye984MQkNMrQygYLEpe', '9810000006', 'DOCTOR', true, '2026-10-18 04:30:00+00', '2026-12-07 06:12:00.167+00');
INSERT INTO public.users (id, name, email, password_hash, phone, role, is_active, created_at, updated_at) VALUES (9, 'Dr. Sana Qureshi', 'dr.qureshi@medicare.in', '$2b$10$uDh2pWJ0.kvNFlKNPFZAhOrliacWW0RCzEye984MQkNMrQygYLEpe', '9810000007', 'DOCTOR', true, '2026-10-18 04:30:00+00', '2026-12-07 06:12:00.169+00');
INSERT INTO public.users (id, name, email, password_hash, phone, role, is_active, created_at, updated_at) VALUES (10, 'Dr. Nikhil Verma', 'dr.verma@medicare.in', '$2b$10$uDh2pWJ0.kvNFlKNPFZAhOrliacWW0RCzEye984MQkNMrQygYLEpe', '9810000008', 'DOCTOR', true, '2026-10-18 04:30:00+00', '2026-12-07 06:12:00.171+00');
INSERT INTO public.users (id, name, email, password_hash, phone, role, is_active, created_at, updated_at) VALUES (11, 'Dr. Farah Ali', 'dr.ali@medicare.in', '$2b$10$uDh2pWJ0.kvNFlKNPFZAhOrliacWW0RCzEye984MQkNMrQygYLEpe', '9810000009', 'DOCTOR', true, '2026-10-18 04:30:00+00', '2026-12-07 06:12:00.172+00');
INSERT INTO public.users (id, name, email, password_hash, phone, role, is_active, created_at, updated_at) VALUES (12, 'Dr. Suresh Menon', 'dr.menon@medicare.in', '$2b$10$uDh2pWJ0.kvNFlKNPFZAhOrliacWW0RCzEye984MQkNMrQygYLEpe', '9810000010', 'DOCTOR', true, '2026-10-18 04:30:00+00', '2026-12-07 06:12:00.174+00');
INSERT INTO public.users (id, name, email, password_hash, phone, role, is_active, created_at, updated_at) VALUES (13, 'Dr. Tanvi Kulkarni', 'dr.kulkarni@medicare.in', '$2b$10$uDh2pWJ0.kvNFlKNPFZAhOrliacWW0RCzEye984MQkNMrQygYLEpe', '9810000011', 'DOCTOR', true, '2026-10-18 04:30:00+00', '2026-12-07 06:12:00.176+00');
INSERT INTO public.users (id, name, email, password_hash, phone, role, is_active, created_at, updated_at) VALUES (14, 'Dr. Imran Sheikh', 'dr.sheikh@medicare.in', '$2b$10$uDh2pWJ0.kvNFlKNPFZAhOrliacWW0RCzEye984MQkNMrQygYLEpe', '9810000012', 'DOCTOR', true, '2026-10-18 04:30:00+00', '2026-12-07 06:12:00.177+00');
INSERT INTO public.users (id, name, email, password_hash, phone, role, is_active, created_at, updated_at) VALUES (15, 'Priya Patel', 'priya@medicare.in', '$2b$10$XT2YKxNUNIFu5NeyPlCprOW/TympuL4MjuNG8vo0PPdDciDgS7V.K', '9820000001', 'PATIENT', true, '2026-10-28 04:30:00+00', '2026-12-07 06:12:00.179+00');
INSERT INTO public.users (id, name, email, password_hash, phone, role, is_active, created_at, updated_at) VALUES (16, 'Aarav Sharma', 'aarav.sharma@example.com', '$2b$10$XT2YKxNUNIFu5NeyPlCprOW/TympuL4MjuNG8vo0PPdDciDgS7V.K', '9820000002', 'PATIENT', true, '2026-11-01 04:30:00+00', '2026-12-07 06:12:00.18+00');
INSERT INTO public.users (id, name, email, password_hash, phone, role, is_active, created_at, updated_at) VALUES (17, 'Rohan Mehta', 'rohan.mehta@example.com', '$2b$10$XT2YKxNUNIFu5NeyPlCprOW/TympuL4MjuNG8vo0PPdDciDgS7V.K', '9820000003', 'PATIENT', true, '2026-11-07 04:30:00+00', '2026-12-07 06:12:00.181+00');
INSERT INTO public.users (id, name, email, password_hash, phone, role, is_active, created_at, updated_at) VALUES (18, 'Sneha Reddy', 'sneha.reddy@example.com', '$2b$10$XT2YKxNUNIFu5NeyPlCprOW/TympuL4MjuNG8vo0PPdDciDgS7V.K', '9820000004', 'PATIENT', true, '2026-11-13 04:30:00+00', '2026-12-07 06:12:00.182+00');
INSERT INTO public.users (id, name, email, password_hash, phone, role, is_active, created_at, updated_at) VALUES (19, 'Kabir Singh', 'kabir.singh@example.com', '$2b$10$XT2YKxNUNIFu5NeyPlCprOW/TympuL4MjuNG8vo0PPdDciDgS7V.K', '9820000005', 'PATIENT', true, '2026-11-19 04:30:00+00', '2026-12-07 06:12:00.184+00');
INSERT INTO public.users (id, name, email, password_hash, phone, role, is_active, created_at, updated_at) VALUES (20, 'Ishita Bose', 'ishita.bose@example.com', '$2b$10$XT2YKxNUNIFu5NeyPlCprOW/TympuL4MjuNG8vo0PPdDciDgS7V.K', '9820000006', 'PATIENT', true, '2026-12-02 04:30:00+00', '2026-12-07 06:12:00.185+00');
INSERT INTO public.users (id, name, email, password_hash, phone, role, is_active, created_at, updated_at) VALUES (21, 'Dev Malhotra', 'dev.malhotra@example.com', '$2b$10$XT2YKxNUNIFu5NeyPlCprOW/TympuL4MjuNG8vo0PPdDciDgS7V.K', '9820000007', 'PATIENT', true, '2026-12-04 04:30:00+00', '2026-12-07 06:12:00.186+00');
INSERT INTO public.users (id, name, email, password_hash, phone, role, is_active, created_at, updated_at) VALUES (22, 'Nandini Pillai', 'nandini.pillai@example.com', '$2b$10$XT2YKxNUNIFu5NeyPlCprOW/TympuL4MjuNG8vo0PPdDciDgS7V.K', '9820000008', 'PATIENT', true, '2026-12-06 04:30:00+00', '2026-12-07 06:12:00.187+00');


--
-- Data for Name: doctors; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.doctors (id, user_id, specialization, qualifications, experience_years, consultation_fee, rating, rating_count, bio, timings, is_available) VALUES (1, 3, 'Cardiologist', 'MBBS, MD (Cardiology)', 14, 800.00, 4.8, 9, 'Senior cardiologist focused on preventive heart care, hypertension and lipid disorders. Believes every treatment plan should start with a conversation.', '{"days": {"fri": [{"end": "13:00", "start": "09:00"}, {"end": "21:00", "start": "16:00"}], "mon": [{"end": "13:00", "start": "09:00"}, {"end": "21:00", "start": "16:00"}], "sat": [{"end": "13:00", "start": "09:00"}, {"end": "21:00", "start": "16:00"}], "sun": [{"end": "13:00", "start": "10:00"}], "thu": [{"end": "13:00", "start": "09:00"}, {"end": "21:00", "start": "16:00"}], "tue": [{"end": "13:00", "start": "09:00"}, {"end": "21:00", "start": "16:00"}], "wed": [{"end": "13:00", "start": "09:00"}, {"end": "21:00", "start": "16:00"}]}, "slotMinutes": 30}', true);
INSERT INTO public.doctors (id, user_id, specialization, qualifications, experience_years, consultation_fee, rating, rating_count, bio, timings, is_available) VALUES (2, 4, 'Dermatologist', 'MBBS, MD (Dermatology)', 9, 600.00, 4.7, 9, 'Treats acne, eczema and hair disorders with evidence based protocols and minimal medication.', '{"days": {"fri": [{"end": "14:00", "start": "10:00"}, {"end": "20:00", "start": "17:00"}], "mon": [{"end": "14:00", "start": "10:00"}, {"end": "20:00", "start": "17:00"}], "sat": [{"end": "14:00", "start": "10:00"}], "sun": [], "thu": [{"end": "14:00", "start": "10:00"}, {"end": "20:00", "start": "17:00"}], "tue": [{"end": "14:00", "start": "10:00"}, {"end": "20:00", "start": "17:00"}], "wed": [{"end": "14:00", "start": "10:00"}, {"end": "20:00", "start": "17:00"}]}, "slotMinutes": 30}', true);
INSERT INTO public.doctors (id, user_id, specialization, qualifications, experience_years, consultation_fee, rating, rating_count, bio, timings, is_available) VALUES (3, 5, 'Pediatrician', 'MBBS, DCH, MD (Pediatrics)', 12, 700.00, 5.0, 3, 'Pediatrician with a special interest in childhood nutrition, immunisation and developmental milestones.', '{"days": {"fri": [{"end": "12:00", "start": "09:00"}, {"end": "19:00", "start": "15:00"}], "mon": [{"end": "12:00", "start": "09:00"}, {"end": "19:00", "start": "15:00"}], "sat": [], "sun": [], "thu": [{"end": "12:00", "start": "09:00"}, {"end": "19:00", "start": "15:00"}], "tue": [{"end": "12:00", "start": "09:00"}, {"end": "19:00", "start": "15:00"}], "wed": [{"end": "12:00", "start": "09:00"}, {"end": "19:00", "start": "15:00"}]}, "slotMinutes": 30}', true);
INSERT INTO public.doctors (id, user_id, specialization, qualifications, experience_years, consultation_fee, rating, rating_count, bio, timings, is_available) VALUES (4, 6, 'Orthopedic', 'MBBS, MS (Orthopedics)', 11, 900.00, 5.0, 2, 'Orthopedic surgeon handling sports injuries, joint pain and fracture management.', '{"days": {"fri": [{"end": "15:00", "start": "11:00"}, {"end": "21:00", "start": "18:00"}], "mon": [{"end": "15:00", "start": "11:00"}, {"end": "21:00", "start": "18:00"}], "sat": [{"end": "16:00", "start": "10:00"}], "sun": [{"end": "14:00", "start": "10:00"}], "thu": [], "tue": [], "wed": [{"end": "15:00", "start": "11:00"}, {"end": "21:00", "start": "18:00"}]}, "slotMinutes": 20}', true);
INSERT INTO public.doctors (id, user_id, specialization, qualifications, experience_years, consultation_fee, rating, rating_count, bio, timings, is_available) VALUES (5, 7, 'General Physician', 'MBBS, MD (Internal Medicine)', 7, 500.00, 4.5, 4, 'Your first stop for fevers, infections, diabetes and lifestyle conditions.', '{"days": {"fri": [{"end": "13:00", "start": "09:00"}, {"end": "21:00", "start": "16:00"}], "mon": [{"end": "13:00", "start": "09:00"}, {"end": "21:00", "start": "16:00"}], "sat": [{"end": "13:00", "start": "09:00"}, {"end": "21:00", "start": "16:00"}], "sun": [{"end": "13:00", "start": "10:00"}], "thu": [{"end": "13:00", "start": "09:00"}, {"end": "21:00", "start": "16:00"}], "tue": [{"end": "13:00", "start": "09:00"}, {"end": "21:00", "start": "16:00"}], "wed": [{"end": "13:00", "start": "09:00"}, {"end": "21:00", "start": "16:00"}]}, "slotMinutes": 30}', true);
INSERT INTO public.doctors (id, user_id, specialization, qualifications, experience_years, consultation_fee, rating, rating_count, bio, timings, is_available) VALUES (6, 8, 'Neurologist', 'MBBS, MD, DM (Neurology)', 15, 1000.00, 4.8, 5, 'Neurologist experienced in migraine, epilepsy and movement disorders.', '{"days": {"fri": [{"end": "14:00", "start": "10:00"}, {"end": "20:00", "start": "17:00"}], "mon": [{"end": "14:00", "start": "10:00"}, {"end": "20:00", "start": "17:00"}], "sat": [{"end": "14:00", "start": "10:00"}], "sun": [], "thu": [{"end": "14:00", "start": "10:00"}, {"end": "20:00", "start": "17:00"}], "tue": [{"end": "14:00", "start": "10:00"}, {"end": "20:00", "start": "17:00"}], "wed": [{"end": "14:00", "start": "10:00"}, {"end": "20:00", "start": "17:00"}]}, "slotMinutes": 30}', true);
INSERT INTO public.doctors (id, user_id, specialization, qualifications, experience_years, consultation_fee, rating, rating_count, bio, timings, is_available) VALUES (7, 9, 'Gynecologist', 'MBBS, MS (Obstetrics & Gynecology)', 10, 750.00, 4.6, 5, 'Supports women through pregnancy, PCOS management and preventive screening.', '{"days": {"fri": [{"end": "12:00", "start": "09:00"}, {"end": "19:00", "start": "15:00"}], "mon": [{"end": "12:00", "start": "09:00"}, {"end": "19:00", "start": "15:00"}], "sat": [], "sun": [], "thu": [{"end": "12:00", "start": "09:00"}, {"end": "19:00", "start": "15:00"}], "tue": [{"end": "12:00", "start": "09:00"}, {"end": "19:00", "start": "15:00"}], "wed": [{"end": "12:00", "start": "09:00"}, {"end": "19:00", "start": "15:00"}]}, "slotMinutes": 30}', true);
INSERT INTO public.doctors (id, user_id, specialization, qualifications, experience_years, consultation_fee, rating, rating_count, bio, timings, is_available) VALUES (8, 10, 'ENT Specialist', 'MBBS, MS (ENT)', 6, 550.00, 5.0, 8, 'ENT specialist for sinus, tonsil and hearing related concerns.', '{"days": {"fri": [{"end": "14:00", "start": "10:00"}, {"end": "20:00", "start": "17:00"}], "mon": [{"end": "14:00", "start": "10:00"}, {"end": "20:00", "start": "17:00"}], "sat": [{"end": "14:00", "start": "10:00"}], "sun": [], "thu": [{"end": "14:00", "start": "10:00"}, {"end": "20:00", "start": "17:00"}], "tue": [{"end": "14:00", "start": "10:00"}, {"end": "20:00", "start": "17:00"}], "wed": [{"end": "14:00", "start": "10:00"}, {"end": "20:00", "start": "17:00"}]}, "slotMinutes": 30}', true);
INSERT INTO public.doctors (id, user_id, specialization, qualifications, experience_years, consultation_fee, rating, rating_count, bio, timings, is_available) VALUES (9, 11, 'Cardiologist', 'MBBS, DNB (Cardiology)', 6, 650.00, 4.5, 6, 'Cardiologist working on early detection of heart disease in young adults.', '{"days": {"fri": [{"end": "15:00", "start": "11:00"}, {"end": "21:00", "start": "18:00"}], "mon": [{"end": "15:00", "start": "11:00"}, {"end": "21:00", "start": "18:00"}], "sat": [{"end": "16:00", "start": "10:00"}], "sun": [{"end": "14:00", "start": "10:00"}], "thu": [], "tue": [], "wed": [{"end": "15:00", "start": "11:00"}, {"end": "21:00", "start": "18:00"}]}, "slotMinutes": 20}', true);
INSERT INTO public.doctors (id, user_id, specialization, qualifications, experience_years, consultation_fee, rating, rating_count, bio, timings, is_available) VALUES (10, 12, 'General Physician', 'MBBS, MD (General Medicine)', 20, 400.00, 4.7, 7, 'Family physician with two decades of experience across chronic and acute care.', '{"days": {"fri": [{"end": "12:00", "start": "09:00"}, {"end": "19:00", "start": "15:00"}], "mon": [{"end": "12:00", "start": "09:00"}, {"end": "19:00", "start": "15:00"}], "sat": [], "sun": [], "thu": [{"end": "12:00", "start": "09:00"}, {"end": "19:00", "start": "15:00"}], "tue": [{"end": "12:00", "start": "09:00"}, {"end": "19:00", "start": "15:00"}], "wed": [{"end": "12:00", "start": "09:00"}, {"end": "19:00", "start": "15:00"}]}, "slotMinutes": 30}', true);
INSERT INTO public.doctors (id, user_id, specialization, qualifications, experience_years, consultation_fee, rating, rating_count, bio, timings, is_available) VALUES (11, 13, 'Dermatologist', 'MBBS, DDVL', 5, 450.00, 4.8, 8, 'Dermatologist interested in pigmentation, allergies and pediatric skin care.', '{"days": {"fri": [{"end": "13:00", "start": "09:00"}, {"end": "21:00", "start": "16:00"}], "mon": [{"end": "13:00", "start": "09:00"}, {"end": "21:00", "start": "16:00"}], "sat": [{"end": "13:00", "start": "09:00"}, {"end": "21:00", "start": "16:00"}], "sun": [{"end": "13:00", "start": "10:00"}], "thu": [{"end": "13:00", "start": "09:00"}, {"end": "21:00", "start": "16:00"}], "tue": [{"end": "13:00", "start": "09:00"}, {"end": "21:00", "start": "16:00"}], "wed": [{"end": "13:00", "start": "09:00"}, {"end": "21:00", "start": "16:00"}]}, "slotMinutes": 30}', true);
INSERT INTO public.doctors (id, user_id, specialization, qualifications, experience_years, consultation_fee, rating, rating_count, bio, timings, is_available) VALUES (12, 14, 'Orthopedic', 'MBBS, MS, MCh (Orthopedics)', 18, 1100.00, 4.3, 4, 'Joint replacement specialist who prefers conservative treatment wherever possible.', '{"days": {"fri": [{"end": "14:00", "start": "10:00"}, {"end": "20:00", "start": "17:00"}], "mon": [{"end": "14:00", "start": "10:00"}, {"end": "20:00", "start": "17:00"}], "sat": [{"end": "14:00", "start": "10:00"}], "sun": [], "thu": [{"end": "14:00", "start": "10:00"}, {"end": "20:00", "start": "17:00"}], "tue": [{"end": "14:00", "start": "10:00"}, {"end": "20:00", "start": "17:00"}], "wed": [{"end": "14:00", "start": "10:00"}, {"end": "20:00", "start": "17:00"}]}, "slotMinutes": 30}', true);


--
-- Data for Name: patients; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.patients (id, user_id, age, gender, blood_group, address, allergies, emergency_contact) VALUES (1, 15, 28, 'FEMALE', 'B+', '14 Lake View Road, Pune', 'Penicillin', '9820000101');
INSERT INTO public.patients (id, user_id, age, gender, blood_group, address, allergies, emergency_contact) VALUES (2, 16, 35, 'MALE', 'O+', '22 MG Road, Bengaluru', NULL, '9820000102');
INSERT INTO public.patients (id, user_id, age, gender, blood_group, address, allergies, emergency_contact) VALUES (3, 17, 42, 'MALE', 'A+', '5 Marine Drive, Mumbai', 'Sulfa drugs', '9820000103');
INSERT INTO public.patients (id, user_id, age, gender, blood_group, address, allergies, emergency_contact) VALUES (4, 18, 31, 'FEMALE', 'AB+', '9 Jubilee Hills, Hyderabad', NULL, '9820000104');
INSERT INTO public.patients (id, user_id, age, gender, blood_group, address, allergies, emergency_contact) VALUES (5, 19, 52, 'MALE', 'B-', '31 Sector 17, Chandigarh', 'Dust, pollen', '9820000105');
INSERT INTO public.patients (id, user_id, age, gender, blood_group, address, allergies, emergency_contact) VALUES (6, 20, 26, 'FEMALE', 'O-', '7 Park Street, Kolkata', NULL, '9820000106');
INSERT INTO public.patients (id, user_id, age, gender, blood_group, address, allergies, emergency_contact) VALUES (7, 21, 8, 'MALE', 'A-', '18 Civil Lines, Delhi', 'Peanuts', '9820000107');
INSERT INTO public.patients (id, user_id, age, gender, blood_group, address, allergies, emergency_contact) VALUES (8, 22, 61, 'FEMALE', 'A+', '3 Beach Road, Kochi', NULL, '9820000108');


--
-- Data for Name: appointments; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (1, 1, 1, '2026-11-27', '11:00:00', 'Chest discomfort and high BP readings', 'COMPLETED', 800.00, NULL, '2026-11-24 02:30:00+00', '2026-12-07 06:12:00.194+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (2, 1, 5, '2026-12-03', '10:30:00', 'Fever and cold for three days', 'COMPLETED', 500.00, NULL, '2026-11-29 13:30:00+00', '2026-12-07 06:12:00.196+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (3, 1, 2, '2026-11-30', '17:30:00', 'Skin rash on forearm', 'CANCELLED', 600.00, 'Cancelled by patient', '2026-11-29 05:30:00+00', '2026-12-07 06:12:00.196+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (4, 1, 5, '2026-12-09', '10:00:00', 'Follow-up after viral fever', 'CONFIRMED', 500.00, NULL, '2026-12-05 07:30:00+00', '2026-12-07 06:12:00.197+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (5, 1, 2, '2026-11-24', '10:30:00', 'Itchy rash on forearm', 'COMPLETED', 600.00, NULL, '2026-11-20 02:30:00+00', '2026-12-07 06:12:00.205+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (6, 4, 2, '2026-11-24', '18:00:00', 'Itchy rash on forearm', 'COMPLETED', 600.00, NULL, '2026-11-23 12:30:00+00', '2026-12-07 06:12:00.206+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (7, 1, 2, '2026-11-24', '13:30:00', 'Acne flare-up on face', 'CANCELLED', 600.00, 'Cancelled by patient', '2026-11-21 12:30:00+00', '2026-12-07 06:12:00.207+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (8, 2, 3, '2026-11-24', '09:30:00', 'Vaccination visit', 'NO_SHOW', 700.00, NULL, '2026-11-21 07:30:00+00', '2026-12-07 06:12:00.207+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (9, 8, 5, '2026-11-24', '09:00:00', 'Fever and cold', 'COMPLETED', 500.00, NULL, '2026-11-21 09:30:00+00', '2026-12-07 06:12:00.208+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (10, 4, 7, '2026-11-24', '17:00:00', 'Routine check-up', 'COMPLETED', 750.00, NULL, '2026-11-23 09:30:00+00', '2026-12-07 06:12:00.209+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (11, 7, 7, '2026-11-24', '18:30:00', 'Period pain', 'COMPLETED', 750.00, NULL, '2026-11-23 06:30:00+00', '2026-12-07 06:12:00.209+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (12, 6, 7, '2026-11-24', '09:30:00', 'Period pain', 'COMPLETED', 750.00, NULL, '2026-11-21 12:30:00+00', '2026-12-07 06:12:00.21+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (13, 3, 10, '2026-11-24', '09:00:00', 'Persistent headache', 'COMPLETED', 400.00, NULL, '2026-11-21 12:30:00+00', '2026-12-07 06:12:00.21+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (14, 6, 10, '2026-11-24', '10:00:00', 'Stomach ache and acidity', 'COMPLETED', 400.00, NULL, '2026-11-22 10:30:00+00', '2026-12-07 06:12:00.211+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (15, 1, 12, '2026-11-24', '12:30:00', 'Neck stiffness', 'NO_SHOW', 1100.00, NULL, '2026-11-20 11:30:00+00', '2026-12-07 06:12:00.212+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (16, 8, 12, '2026-11-24', '10:00:00', 'Ankle sprain follow-up', 'COMPLETED', 1100.00, NULL, '2026-11-20 11:30:00+00', '2026-12-07 06:12:00.213+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (17, 6, 2, '2026-11-25', '10:00:00', 'Acne flare-up on face', 'COMPLETED', 600.00, NULL, '2026-11-21 06:30:00+00', '2026-12-07 06:12:00.214+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (18, 5, 2, '2026-11-25', '12:30:00', 'Dry skin and eczema', 'COMPLETED', 600.00, NULL, '2026-11-22 03:30:00+00', '2026-12-07 06:12:00.215+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (19, 5, 9, '2026-11-25', '19:00:00', 'Follow-up after ECG', 'COMPLETED', 650.00, NULL, '2026-11-22 14:30:00+00', '2026-12-07 06:12:00.216+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (20, 2, 9, '2026-11-25', '11:20:00', 'Follow-up after ECG', 'COMPLETED', 650.00, NULL, '2026-11-23 05:30:00+00', '2026-12-07 06:12:00.217+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (21, 8, 11, '2026-11-25', '09:30:00', 'Dry skin and eczema', 'COMPLETED', 450.00, NULL, '2026-11-23 14:30:00+00', '2026-12-07 06:12:00.22+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (22, 3, 11, '2026-11-25', '19:30:00', 'Dry skin and eczema', 'COMPLETED', 450.00, NULL, '2026-11-24 09:30:00+00', '2026-12-07 06:12:00.222+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (23, 2, 12, '2026-11-25', '18:00:00', 'Knee pain while walking', 'COMPLETED', 1100.00, NULL, '2026-11-24 05:30:00+00', '2026-12-07 06:12:00.223+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (24, 2, 12, '2026-11-25', '10:30:00', 'Lower back pain', 'COMPLETED', 1100.00, NULL, '2026-11-24 02:30:00+00', '2026-12-07 06:12:00.224+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (25, 6, 12, '2026-11-25', '19:30:00', 'Neck stiffness', 'COMPLETED', 1100.00, NULL, '2026-11-23 12:30:00+00', '2026-12-07 06:12:00.224+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (26, 3, 2, '2026-11-26', '11:00:00', 'Acne flare-up on face', 'COMPLETED', 600.00, NULL, '2026-11-23 06:30:00+00', '2026-12-07 06:12:00.225+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (27, 8, 3, '2026-11-26', '11:30:00', 'Poor appetite in toddler', 'COMPLETED', 700.00, NULL, '2026-11-23 08:30:00+00', '2026-12-07 06:12:00.226+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (28, 5, 3, '2026-11-26', '18:00:00', 'Vaccination visit', 'COMPLETED', 700.00, NULL, '2026-11-22 10:30:00+00', '2026-12-07 06:12:00.227+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (29, 1, 5, '2026-11-26', '17:30:00', 'Fatigue and weakness', 'COMPLETED', 500.00, NULL, '2026-11-25 04:30:00+00', '2026-12-07 06:12:00.228+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (30, 8, 6, '2026-11-26', '12:30:00', 'Dizziness in the morning', 'COMPLETED', 1000.00, NULL, '2026-11-22 07:30:00+00', '2026-12-07 06:12:00.228+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (31, 4, 6, '2026-11-26', '10:30:00', 'Recurring migraine', 'COMPLETED', 1000.00, NULL, '2026-11-22 10:30:00+00', '2026-12-07 06:12:00.229+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (32, 2, 6, '2026-11-26', '17:00:00', 'Recurring migraine', 'COMPLETED', 1000.00, NULL, '2026-11-25 11:30:00+00', '2026-12-07 06:12:00.23+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (33, 1, 10, '2026-11-26', '10:30:00', 'Persistent headache', 'COMPLETED', 400.00, NULL, '2026-11-24 07:30:00+00', '2026-12-07 06:12:00.231+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (34, 8, 10, '2026-11-26', '09:00:00', 'Persistent headache', 'COMPLETED', 400.00, NULL, '2026-11-24 13:30:00+00', '2026-12-07 06:12:00.231+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (35, 3, 11, '2026-11-26', '16:30:00', 'Itchy rash on forearm', 'COMPLETED', 450.00, NULL, '2026-11-25 02:30:00+00', '2026-12-07 06:12:00.232+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (36, 2, 11, '2026-11-26', '17:30:00', 'Acne flare-up on face', 'COMPLETED', 450.00, NULL, '2026-11-22 10:30:00+00', '2026-12-07 06:12:00.232+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (37, 3, 2, '2026-11-27', '12:30:00', 'Hair fall for three months', 'COMPLETED', 600.00, NULL, '2026-11-23 06:30:00+00', '2026-12-07 06:12:00.233+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (38, 4, 2, '2026-11-27', '11:30:00', 'Hair fall for three months', 'CANCELLED', 600.00, 'Cancelled by patient', '2026-11-25 06:30:00+00', '2026-12-07 06:12:00.234+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (39, 2, 2, '2026-11-27', '12:00:00', 'Dry skin and eczema', 'COMPLETED', 600.00, NULL, '2026-11-23 08:30:00+00', '2026-12-07 06:12:00.234+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (40, 2, 6, '2026-11-27', '13:00:00', 'Tingling in fingers', 'CANCELLED', 1000.00, 'Cancelled by patient', '2026-11-24 11:30:00+00', '2026-12-07 06:12:00.235+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (41, 3, 6, '2026-11-27', '12:00:00', 'Recurring migraine', 'COMPLETED', 1000.00, NULL, '2026-11-23 09:30:00+00', '2026-12-07 06:12:00.236+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (42, 1, 8, '2026-11-27', '10:30:00', 'Sore throat for a week', 'COMPLETED', 550.00, NULL, '2026-11-25 08:30:00+00', '2026-12-07 06:12:00.237+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (43, 5, 9, '2026-11-27', '12:20:00', 'BP review and medication check', 'COMPLETED', 650.00, NULL, '2026-11-24 12:30:00+00', '2026-12-07 06:12:00.237+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (44, 7, 9, '2026-11-27', '11:00:00', 'BP review and medication check', 'NO_SHOW', 650.00, NULL, '2026-11-24 13:30:00+00', '2026-12-07 06:12:00.238+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (45, 2, 9, '2026-11-27', '13:40:00', 'BP review and medication check', 'COMPLETED', 650.00, NULL, '2026-11-26 02:30:00+00', '2026-12-07 06:12:00.239+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (46, 4, 10, '2026-11-27', '15:00:00', 'Fatigue and weakness', 'COMPLETED', 400.00, NULL, '2026-11-23 05:30:00+00', '2026-12-07 06:12:00.24+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (47, 7, 10, '2026-11-27', '11:30:00', 'Persistent headache', 'COMPLETED', 400.00, NULL, '2026-11-23 11:30:00+00', '2026-12-07 06:12:00.24+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (48, 1, 11, '2026-11-27', '10:00:00', 'Acne flare-up on face', 'CANCELLED', 450.00, 'Cancelled by patient', '2026-11-25 09:30:00+00', '2026-12-07 06:12:00.241+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (49, 1, 11, '2026-11-27', '18:00:00', 'Dry skin and eczema', 'COMPLETED', 450.00, NULL, '2026-11-25 12:30:00+00', '2026-12-07 06:12:00.242+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (50, 4, 11, '2026-11-27', '09:30:00', 'Hair fall for three months', 'COMPLETED', 450.00, NULL, '2026-11-23 13:30:00+00', '2026-12-07 06:12:00.243+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (51, 3, 1, '2026-11-28', '12:30:00', 'Follow-up after ECG', 'COMPLETED', 800.00, NULL, '2026-11-26 10:30:00+00', '2026-12-07 06:12:00.243+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (52, 8, 1, '2026-11-28', '17:30:00', 'Follow-up after ECG', 'NO_SHOW', 800.00, NULL, '2026-11-27 05:30:00+00', '2026-12-07 06:12:00.244+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (53, 3, 1, '2026-11-28', '18:00:00', 'Follow-up after ECG', 'COMPLETED', 800.00, NULL, '2026-11-26 02:30:00+00', '2026-12-07 06:12:00.245+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (54, 3, 2, '2026-11-28', '10:00:00', 'Itchy rash on forearm', 'COMPLETED', 600.00, NULL, '2026-11-25 09:30:00+00', '2026-12-07 06:12:00.246+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (55, 8, 2, '2026-11-28', '10:30:00', 'Itchy rash on forearm', 'COMPLETED', 600.00, NULL, '2026-11-26 03:30:00+00', '2026-12-07 06:12:00.246+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (56, 3, 6, '2026-11-28', '11:30:00', 'Recurring migraine', 'COMPLETED', 1000.00, NULL, '2026-11-26 11:30:00+00', '2026-12-07 06:12:00.247+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (57, 7, 6, '2026-11-28', '10:00:00', 'Sleep disturbance', 'COMPLETED', 1000.00, NULL, '2026-11-27 09:30:00+00', '2026-12-07 06:12:00.247+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (58, 4, 6, '2026-11-28', '13:00:00', 'Tingling in fingers', 'CANCELLED', 1000.00, 'Cancelled by patient', '2026-11-27 11:30:00+00', '2026-12-07 06:12:00.248+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (59, 3, 8, '2026-11-28', '10:30:00', 'Ringing in the ears', 'CANCELLED', 550.00, 'Cancelled by patient', '2026-11-27 06:30:00+00', '2026-12-07 06:12:00.249+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (60, 6, 8, '2026-11-28', '11:30:00', 'Sore throat for a week', 'COMPLETED', 550.00, NULL, '2026-11-25 13:30:00+00', '2026-12-07 06:12:00.25+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (61, 8, 8, '2026-11-28', '10:00:00', 'Ear pain', 'COMPLETED', 550.00, NULL, '2026-11-25 14:30:00+00', '2026-12-07 06:12:00.25+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (62, 8, 11, '2026-11-28', '12:30:00', 'Itchy rash on forearm', 'COMPLETED', 450.00, NULL, '2026-11-27 05:30:00+00', '2026-12-07 06:12:00.251+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (63, 5, 11, '2026-11-28', '12:00:00', 'Hair fall for three months', 'COMPLETED', 450.00, NULL, '2026-11-27 14:30:00+00', '2026-12-07 06:12:00.252+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (64, 4, 1, '2026-11-29', '12:00:00', 'Palpitations while climbing stairs', 'COMPLETED', 800.00, NULL, '2026-11-27 07:30:00+00', '2026-12-07 06:12:00.252+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (65, 6, 1, '2026-11-29', '10:00:00', 'Chest pain since two days', 'NO_SHOW', 800.00, NULL, '2026-11-25 08:30:00+00', '2026-12-07 06:12:00.253+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (66, 4, 1, '2026-11-29', '10:30:00', 'Palpitations while climbing stairs', 'COMPLETED', 800.00, NULL, '2026-11-25 06:30:00+00', '2026-12-07 06:12:00.254+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (67, 1, 4, '2026-11-29', '11:00:00', 'Knee pain while walking', 'COMPLETED', 900.00, NULL, '2026-11-26 03:30:00+00', '2026-12-07 06:12:00.254+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (68, 2, 4, '2026-11-29', '13:20:00', 'Lower back pain', 'CANCELLED', 900.00, 'Cancelled by patient', '2026-11-26 07:30:00+00', '2026-12-07 06:12:00.255+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (69, 6, 4, '2026-11-29', '10:20:00', 'Neck stiffness', 'COMPLETED', 900.00, NULL, '2026-11-26 11:30:00+00', '2026-12-07 06:12:00.255+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (70, 6, 5, '2026-11-29', '12:00:00', 'Fever and cold', 'COMPLETED', 500.00, NULL, '2026-11-28 06:30:00+00', '2026-12-07 06:12:00.256+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (71, 6, 5, '2026-11-29', '11:30:00', 'Persistent headache', 'COMPLETED', 500.00, NULL, '2026-11-25 03:30:00+00', '2026-12-07 06:12:00.257+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (72, 5, 9, '2026-11-29', '13:20:00', 'Palpitations while climbing stairs', 'COMPLETED', 650.00, NULL, '2026-11-26 14:30:00+00', '2026-12-07 06:12:00.257+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (73, 2, 11, '2026-11-29', '12:00:00', 'Hair fall for three months', 'COMPLETED', 450.00, NULL, '2026-11-27 05:30:00+00', '2026-12-07 06:12:00.258+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (74, 4, 1, '2026-11-30', '12:30:00', 'BP review and medication check', 'COMPLETED', 800.00, NULL, '2026-11-27 07:30:00+00', '2026-12-07 06:12:00.259+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (75, 3, 1, '2026-11-30', '18:30:00', 'Follow-up after ECG', 'COMPLETED', 800.00, NULL, '2026-11-29 10:30:00+00', '2026-12-07 06:12:00.259+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (76, 5, 2, '2026-11-30', '13:30:00', 'Acne flare-up on face', 'COMPLETED', 600.00, NULL, '2026-11-29 12:30:00+00', '2026-12-07 06:12:00.26+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (77, 2, 2, '2026-11-30', '11:30:00', 'Hair fall for three months', 'COMPLETED', 600.00, NULL, '2026-11-28 14:30:00+00', '2026-12-07 06:12:00.261+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (78, 2, 4, '2026-11-30', '13:00:00', 'Neck stiffness', 'COMPLETED', 900.00, NULL, '2026-11-28 07:30:00+00', '2026-12-07 06:12:00.261+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (79, 8, 4, '2026-11-30', '20:20:00', 'Neck stiffness', 'COMPLETED', 900.00, NULL, '2026-11-26 12:30:00+00', '2026-12-07 06:12:00.262+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (80, 8, 4, '2026-11-30', '11:20:00', 'Ankle sprain follow-up', 'CANCELLED', 900.00, 'Cancelled by patient', '2026-11-26 06:30:00+00', '2026-12-07 06:12:00.262+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (81, 8, 6, '2026-11-30', '11:00:00', 'Tingling in fingers', 'COMPLETED', 1000.00, NULL, '2026-11-29 12:30:00+00', '2026-12-07 06:12:00.263+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (82, 2, 8, '2026-11-30', '11:00:00', 'Sore throat for a week', 'COMPLETED', 550.00, NULL, '2026-11-28 10:30:00+00', '2026-12-07 06:12:00.264+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (83, 7, 8, '2026-11-30', '10:30:00', 'Ear pain', 'COMPLETED', 550.00, NULL, '2026-11-28 07:30:00+00', '2026-12-07 06:12:00.264+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (84, 1, 9, '2026-11-30', '20:20:00', 'Chest pain since two days', 'COMPLETED', 650.00, NULL, '2026-11-29 10:30:00+00', '2026-12-07 06:12:00.265+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (85, 4, 10, '2026-11-30', '18:30:00', 'Stomach ache and acidity', 'COMPLETED', 400.00, NULL, '2026-11-27 07:30:00+00', '2026-12-07 06:12:00.266+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (86, 3, 10, '2026-11-30', '10:30:00', 'Fever and cold', 'COMPLETED', 400.00, NULL, '2026-11-29 03:30:00+00', '2026-12-07 06:12:00.267+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (87, 5, 10, '2026-11-30', '15:30:00', 'Fatigue and weakness', 'COMPLETED', 400.00, NULL, '2026-11-27 08:30:00+00', '2026-12-07 06:12:00.268+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (88, 6, 11, '2026-11-30', '19:30:00', 'Acne flare-up on face', 'COMPLETED', 450.00, NULL, '2026-11-26 03:30:00+00', '2026-12-07 06:12:00.268+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (89, 1, 11, '2026-11-30', '09:00:00', 'Dry skin and eczema', 'COMPLETED', 450.00, NULL, '2026-11-29 11:30:00+00', '2026-12-07 06:12:00.269+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (90, 6, 12, '2026-11-30', '12:30:00', 'Knee pain while walking', 'COMPLETED', 1100.00, NULL, '2026-11-29 07:30:00+00', '2026-12-07 06:12:00.269+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (91, 7, 12, '2026-11-30', '13:30:00', 'Lower back pain', 'COMPLETED', 1100.00, NULL, '2026-11-26 14:30:00+00', '2026-12-07 06:12:00.27+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (92, 8, 12, '2026-11-30', '17:30:00', 'Ankle sprain follow-up', 'COMPLETED', 1100.00, NULL, '2026-11-26 05:30:00+00', '2026-12-07 06:12:00.271+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (93, 3, 1, '2026-12-01', '09:00:00', 'Follow-up after ECG', 'COMPLETED', 800.00, NULL, '2026-11-29 07:30:00+00', '2026-12-07 06:12:00.271+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (94, 5, 1, '2026-12-01', '11:00:00', 'Palpitations while climbing stairs', 'COMPLETED', 800.00, NULL, '2026-11-28 08:30:00+00', '2026-12-07 06:12:00.272+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (95, 2, 2, '2026-12-01', '13:30:00', 'Acne flare-up on face', 'COMPLETED', 600.00, NULL, '2026-11-30 03:30:00+00', '2026-12-07 06:12:00.272+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (96, 8, 2, '2026-12-01', '12:30:00', 'Dry skin and eczema', 'COMPLETED', 600.00, NULL, '2026-11-30 03:30:00+00', '2026-12-07 06:12:00.273+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (97, 1, 8, '2026-12-01', '19:30:00', 'Sore throat for a week', 'CANCELLED', 550.00, 'Cancelled by patient', '2026-11-27 09:30:00+00', '2026-12-07 06:12:00.274+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (98, 4, 8, '2026-12-01', '12:00:00', 'Sore throat for a week', 'COMPLETED', 550.00, NULL, '2026-11-28 13:30:00+00', '2026-12-07 06:12:00.274+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (99, 4, 10, '2026-12-01', '09:00:00', 'Fever and cold', 'COMPLETED', 400.00, NULL, '2026-11-29 04:30:00+00', '2026-12-07 06:12:00.275+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (100, 2, 12, '2026-12-01', '13:00:00', 'Knee pain while walking', 'COMPLETED', 1100.00, NULL, '2026-11-30 11:30:00+00', '2026-12-07 06:12:00.275+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (101, 8, 3, '2026-12-02', '10:00:00', 'Child fever and cough', 'COMPLETED', 700.00, NULL, '2026-11-29 07:30:00+00', '2026-12-07 06:12:00.276+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (102, 1, 3, '2026-12-02', '09:30:00', 'Growth check-up', 'CANCELLED', 700.00, 'Cancelled by patient', '2026-12-01 12:30:00+00', '2026-12-07 06:12:00.276+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (103, 6, 5, '2026-12-02', '16:30:00', 'Fever and cold', 'CANCELLED', 500.00, 'Cancelled by patient', '2026-11-28 09:30:00+00', '2026-12-07 06:12:00.277+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (104, 2, 6, '2026-12-02', '19:30:00', 'Dizziness in the morning', 'COMPLETED', 1000.00, NULL, '2026-11-30 13:30:00+00', '2026-12-07 06:12:00.277+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (105, 5, 6, '2026-12-02', '13:00:00', 'Dizziness in the morning', 'COMPLETED', 1000.00, NULL, '2026-11-30 11:30:00+00', '2026-12-07 06:12:00.278+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (106, 6, 7, '2026-12-02', '09:00:00', 'Routine check-up', 'COMPLETED', 750.00, NULL, '2026-12-01 03:30:00+00', '2026-12-07 06:12:00.279+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (107, 7, 7, '2026-12-02', '09:30:00', 'Routine check-up', 'COMPLETED', 750.00, NULL, '2026-12-01 13:30:00+00', '2026-12-07 06:12:00.279+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (108, 1, 8, '2026-12-02', '12:00:00', 'Ear pain', 'COMPLETED', 550.00, NULL, '2026-12-01 05:30:00+00', '2026-12-07 06:12:00.28+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (109, 3, 10, '2026-12-02', '09:00:00', 'Fever and cold', 'COMPLETED', 400.00, NULL, '2026-11-28 04:30:00+00', '2026-12-07 06:12:00.28+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (110, 7, 11, '2026-12-02', '12:30:00', 'Hair fall for three months', 'NO_SHOW', 450.00, NULL, '2026-11-28 04:30:00+00', '2026-12-07 06:12:00.281+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (111, 2, 11, '2026-12-02', '20:00:00', 'Itchy rash on forearm', 'NO_SHOW', 450.00, NULL, '2026-11-28 14:30:00+00', '2026-12-07 06:12:00.282+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (112, 6, 12, '2026-12-02', '13:30:00', 'Lower back pain', 'COMPLETED', 1100.00, NULL, '2026-11-30 09:30:00+00', '2026-12-07 06:12:00.282+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (113, 7, 12, '2026-12-02', '12:00:00', 'Neck stiffness', 'COMPLETED', 1100.00, NULL, '2026-11-28 11:30:00+00', '2026-12-07 06:12:00.283+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (114, 4, 2, '2026-12-03', '11:00:00', 'Itchy rash on forearm', 'COMPLETED', 600.00, NULL, '2026-11-30 04:30:00+00', '2026-12-07 06:12:00.283+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (115, 1, 2, '2026-12-03', '10:00:00', 'Itchy rash on forearm', 'COMPLETED', 600.00, NULL, '2026-12-01 09:30:00+00', '2026-12-07 06:12:00.284+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (116, 8, 2, '2026-12-03', '17:30:00', 'Hair fall for three months', 'COMPLETED', 600.00, NULL, '2026-12-02 11:30:00+00', '2026-12-07 06:12:00.284+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (117, 4, 5, '2026-12-03', '12:00:00', 'Fever and cold', 'COMPLETED', 500.00, NULL, '2026-11-29 12:30:00+00', '2026-12-07 06:12:00.285+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (118, 3, 5, '2026-12-03', '09:00:00', 'Fever and cold', 'COMPLETED', 500.00, NULL, '2026-11-30 07:30:00+00', '2026-12-07 06:12:00.286+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (119, 2, 6, '2026-12-03', '13:00:00', 'Dizziness in the morning', 'CANCELLED', 1000.00, 'Cancelled by patient', '2026-12-01 06:30:00+00', '2026-12-07 06:12:00.286+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (120, 6, 7, '2026-12-03', '15:30:00', 'Routine check-up', 'COMPLETED', 750.00, NULL, '2026-12-02 06:30:00+00', '2026-12-07 06:12:00.287+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (121, 2, 7, '2026-12-03', '11:00:00', 'PCOS follow-up', 'COMPLETED', 750.00, NULL, '2026-11-29 05:30:00+00', '2026-12-07 06:12:00.288+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (122, 2, 8, '2026-12-03', '17:00:00', 'Sore throat for a week', 'COMPLETED', 550.00, NULL, '2026-12-02 13:30:00+00', '2026-12-07 06:12:00.288+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (123, 5, 10, '2026-12-03', '18:30:00', 'Stomach ache and acidity', 'CANCELLED', 400.00, 'Cancelled by patient', '2026-12-01 10:30:00+00', '2026-12-07 06:12:00.289+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (124, 3, 10, '2026-12-03', '09:30:00', 'Fatigue and weakness', 'NO_SHOW', 400.00, NULL, '2026-11-30 09:30:00+00', '2026-12-07 06:12:00.289+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (125, 5, 1, '2026-12-04', '11:00:00', 'Chest pain since two days', 'COMPLETED', 800.00, NULL, '2026-12-02 09:30:00+00', '2026-12-07 06:12:00.29+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (126, 1, 2, '2026-12-04', '13:30:00', 'Itchy rash on forearm', 'COMPLETED', 600.00, NULL, '2026-12-02 05:30:00+00', '2026-12-07 06:12:00.29+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (127, 4, 5, '2026-12-04', '11:00:00', 'Fatigue and weakness', 'COMPLETED', 500.00, NULL, '2026-11-30 09:30:00+00', '2026-12-07 06:12:00.291+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (128, 5, 7, '2026-12-04', '09:00:00', 'PCOS follow-up', 'COMPLETED', 750.00, NULL, '2026-12-03 10:30:00+00', '2026-12-07 06:12:00.291+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (129, 4, 8, '2026-12-04', '13:00:00', 'Ear pain', 'COMPLETED', 550.00, NULL, '2026-11-30 11:30:00+00', '2026-12-07 06:12:00.292+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (130, 6, 8, '2026-12-04', '17:30:00', 'Blocked nose and sinus pressure', 'COMPLETED', 550.00, NULL, '2026-12-02 08:30:00+00', '2026-12-07 06:12:00.293+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (131, 4, 8, '2026-12-04', '12:00:00', 'Ear pain', 'COMPLETED', 550.00, NULL, '2026-11-30 08:30:00+00', '2026-12-07 06:12:00.293+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (132, 3, 9, '2026-12-04', '11:00:00', 'BP review and medication check', 'NO_SHOW', 650.00, NULL, '2026-12-01 07:30:00+00', '2026-12-07 06:12:00.294+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (133, 8, 11, '2026-12-04', '12:30:00', 'Acne flare-up on face', 'COMPLETED', 450.00, NULL, '2026-12-03 08:30:00+00', '2026-12-07 06:12:00.295+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (134, 3, 11, '2026-12-04', '12:00:00', 'Hair fall for three months', 'NO_SHOW', 450.00, NULL, '2026-12-02 04:30:00+00', '2026-12-07 06:12:00.295+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (135, 1, 11, '2026-12-04', '11:30:00', 'Dry skin and eczema', 'COMPLETED', 450.00, NULL, '2026-12-01 04:30:00+00', '2026-12-07 06:12:00.295+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (136, 8, 1, '2026-12-05', '18:30:00', 'Chest pain since two days', 'CANCELLED', 800.00, 'Cancelled by patient', '2026-12-01 11:30:00+00', '2026-12-07 06:12:00.296+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (137, 1, 1, '2026-12-05', '12:30:00', 'BP review and medication check', 'COMPLETED', 800.00, NULL, '2026-12-02 03:30:00+00', '2026-12-07 06:12:00.296+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (138, 2, 5, '2026-12-05', '12:00:00', 'Fatigue and weakness', 'COMPLETED', 500.00, NULL, '2026-12-01 09:30:00+00', '2026-12-07 06:12:00.297+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (139, 4, 5, '2026-12-05', '09:00:00', 'Fever and cold', 'NO_SHOW', 500.00, NULL, '2026-12-03 10:30:00+00', '2026-12-07 06:12:00.297+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (140, 5, 5, '2026-12-05', '17:00:00', 'Persistent headache', 'COMPLETED', 500.00, NULL, '2026-12-04 09:30:00+00', '2026-12-07 06:12:00.298+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (141, 2, 6, '2026-12-05', '10:00:00', 'Sleep disturbance', 'CANCELLED', 1000.00, 'Cancelled by patient', '2026-12-02 04:30:00+00', '2026-12-07 06:12:00.299+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (142, 1, 6, '2026-12-05', '10:30:00', 'Dizziness in the morning', 'COMPLETED', 1000.00, NULL, '2026-12-03 12:30:00+00', '2026-12-07 06:12:00.299+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (143, 1, 8, '2026-12-05', '13:30:00', 'Sore throat for a week', 'COMPLETED', 550.00, NULL, '2026-12-03 04:30:00+00', '2026-12-07 06:12:00.3+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (144, 6, 8, '2026-12-05', '11:30:00', 'Ringing in the ears', 'COMPLETED', 550.00, NULL, '2026-12-03 14:30:00+00', '2026-12-07 06:12:00.302+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (145, 5, 8, '2026-12-05', '10:00:00', 'Sore throat for a week', 'COMPLETED', 550.00, NULL, '2026-12-01 13:30:00+00', '2026-12-07 06:12:00.303+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (146, 1, 11, '2026-12-05', '10:00:00', 'Hair fall for three months', 'CANCELLED', 450.00, 'Cancelled by patient', '2026-12-03 03:30:00+00', '2026-12-07 06:12:00.305+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (147, 3, 1, '2026-12-06', '11:00:00', 'Follow-up after ECG', 'COMPLETED', 800.00, NULL, '2026-12-04 13:30:00+00', '2026-12-07 06:12:00.306+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (148, 3, 1, '2026-12-06', '10:00:00', 'Palpitations while climbing stairs', 'COMPLETED', 800.00, NULL, '2026-12-05 05:30:00+00', '2026-12-07 06:12:00.306+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (149, 8, 5, '2026-12-06', '11:30:00', 'Fatigue and weakness', 'COMPLETED', 500.00, NULL, '2026-12-05 12:30:00+00', '2026-12-07 06:12:00.307+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (150, 1, 5, '2026-12-06', '11:00:00', 'Fatigue and weakness', 'COMPLETED', 500.00, NULL, '2026-12-02 14:30:00+00', '2026-12-07 06:12:00.307+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (151, 7, 9, '2026-12-06', '11:20:00', 'Chest pain since two days', 'COMPLETED', 650.00, NULL, '2026-12-04 02:30:00+00', '2026-12-07 06:12:00.308+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (152, 2, 9, '2026-12-06', '11:40:00', 'BP review and medication check', 'COMPLETED', 650.00, NULL, '2026-12-05 10:30:00+00', '2026-12-07 06:12:00.309+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (153, 7, 11, '2026-12-06', '12:30:00', 'Acne flare-up on face', 'COMPLETED', 450.00, NULL, '2026-12-02 05:30:00+00', '2026-12-07 06:12:00.309+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (154, 3, 11, '2026-12-06', '12:00:00', 'Dry skin and eczema', 'COMPLETED', 450.00, NULL, '2026-12-04 14:30:00+00', '2026-12-07 06:12:00.31+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (155, 2, 1, '2026-12-07', '09:00:00', 'Follow-up after ECG', 'COMPLETED', 800.00, NULL, '2026-12-05 04:30:00+00', '2026-12-07 06:12:00.31+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (156, 3, 1, '2026-12-07', '09:30:00', 'BP review and medication check', 'CONFIRMED', 800.00, NULL, '2026-12-03 04:30:00+00', '2026-12-07 06:12:00.311+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (157, 4, 1, '2026-12-07', '10:30:00', 'Palpitations while climbing stairs', 'CONFIRMED', 800.00, NULL, '2026-12-06 12:30:00+00', '2026-12-07 06:12:00.311+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (158, 5, 1, '2026-12-07', '11:30:00', 'Chest pain since two days', 'CONFIRMED', 800.00, NULL, '2026-12-05 12:30:00+00', '2026-12-07 06:12:00.312+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (159, 6, 1, '2026-12-07', '12:00:00', 'Breathlessness on exertion', 'CONFIRMED', 800.00, NULL, '2026-12-04 07:30:00+00', '2026-12-07 06:12:00.312+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (160, 8, 2, '2026-12-07', '12:00:00', 'Itchy rash on forearm', 'CONFIRMED', 600.00, NULL, '2026-12-04 07:30:00+00', '2026-12-07 06:12:00.313+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (161, 8, 2, '2026-12-07', '17:00:00', 'Acne flare-up on face', 'CONFIRMED', 600.00, NULL, '2026-12-03 09:30:00+00', '2026-12-07 06:12:00.313+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (162, 6, 3, '2026-12-07', '16:00:00', 'Vaccination visit', 'CONFIRMED', 700.00, NULL, '2026-12-04 14:30:00+00', '2026-12-07 06:12:00.314+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (163, 4, 4, '2026-12-07', '19:00:00', 'Knee pain while walking', 'CONFIRMED', 900.00, NULL, '2026-12-04 03:30:00+00', '2026-12-07 06:12:00.314+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (164, 4, 5, '2026-12-07', '09:00:00', 'Stomach ache and acidity', 'CONFIRMED', 500.00, NULL, '2026-12-04 13:30:00+00', '2026-12-07 06:12:00.315+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (165, 5, 5, '2026-12-07', '17:00:00', 'Persistent headache', 'CONFIRMED', 500.00, NULL, '2026-12-05 03:30:00+00', '2026-12-07 06:12:00.316+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (166, 7, 6, '2026-12-07', '10:00:00', 'Recurring migraine', 'CONFIRMED', 1000.00, NULL, '2026-12-06 02:30:00+00', '2026-12-07 06:12:00.318+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (167, 6, 7, '2026-12-07', '09:30:00', 'PCOS follow-up', 'CONFIRMED', 750.00, NULL, '2026-12-04 14:30:00+00', '2026-12-07 06:12:00.318+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (168, 2, 7, '2026-12-07', '15:00:00', 'Routine check-up', 'CONFIRMED', 750.00, NULL, '2026-12-05 13:30:00+00', '2026-12-07 06:12:00.319+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (169, 2, 8, '2026-12-07', '17:30:00', 'Ringing in the ears', 'CONFIRMED', 550.00, NULL, '2026-12-04 08:30:00+00', '2026-12-07 06:12:00.319+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (170, 2, 8, '2026-12-07', '11:30:00', 'Ringing in the ears', 'CONFIRMED', 550.00, NULL, '2026-12-04 11:30:00+00', '2026-12-07 06:12:00.32+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (171, 3, 9, '2026-12-07', '12:20:00', 'BP review and medication check', 'CONFIRMED', 650.00, NULL, '2026-12-05 10:30:00+00', '2026-12-07 06:12:00.331+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (172, 2, 9, '2026-12-07', '12:00:00', 'Palpitations while climbing stairs', 'CONFIRMED', 650.00, NULL, '2026-12-05 13:30:00+00', '2026-12-07 06:12:00.332+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (173, 6, 10, '2026-12-07', '18:00:00', 'Fever and cold', 'CONFIRMED', 400.00, NULL, '2026-12-06 12:30:00+00', '2026-12-07 06:12:00.333+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (174, 7, 10, '2026-12-07', '18:30:00', 'Fatigue and weakness', 'CONFIRMED', 400.00, NULL, '2026-12-04 09:30:00+00', '2026-12-07 06:12:00.333+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (175, 7, 11, '2026-12-07', '18:00:00', 'Acne flare-up on face', 'CONFIRMED', 450.00, NULL, '2026-12-04 14:30:00+00', '2026-12-07 06:12:00.334+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (176, 6, 12, '2026-12-07', '19:30:00', 'Neck stiffness', 'CONFIRMED', 1100.00, NULL, '2026-12-03 12:30:00+00', '2026-12-07 06:12:00.334+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (177, 3, 5, '2026-12-08', '16:30:00', 'Stomach ache and acidity', 'CONFIRMED', 500.00, NULL, '2026-12-04 05:30:00+00', '2026-12-07 06:12:00.335+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (178, 3, 12, '2026-12-08', '19:00:00', 'Lower back pain', 'CONFIRMED', 1100.00, NULL, '2026-12-05 07:30:00+00', '2026-12-07 06:12:00.336+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (179, 3, 11, '2026-12-08', '20:30:00', 'Itchy rash on forearm', 'CONFIRMED', 450.00, NULL, '2026-12-06 12:30:00+00', '2026-12-07 06:12:00.336+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (180, 2, 10, '2026-12-08', '17:30:00', 'Stomach ache and acidity', 'CONFIRMED', 400.00, NULL, '2026-12-04 06:30:00+00', '2026-12-07 06:12:00.337+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (181, 5, 6, '2026-12-09', '19:30:00', 'Sleep disturbance', 'CONFIRMED', 1000.00, NULL, '2026-12-06 11:30:00+00', '2026-12-07 06:12:00.337+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (182, 6, 1, '2026-12-09', '09:30:00', 'BP review and medication check', 'CONFIRMED', 800.00, NULL, '2026-12-06 08:30:00+00', '2026-12-07 06:12:00.338+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (183, 6, 9, '2026-12-09', '18:00:00', 'Chest pain since two days', 'CONFIRMED', 650.00, NULL, '2026-12-06 09:30:00+00', '2026-12-07 06:12:00.34+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (184, 8, 7, '2026-12-09', '11:30:00', 'Routine check-up', 'CONFIRMED', 750.00, NULL, '2026-12-07 05:30:00+00', '2026-12-07 06:12:00.34+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (185, 5, 2, '2026-12-09', '18:30:00', 'Hair fall for three months', 'CONFIRMED', 600.00, NULL, '2026-12-07 13:30:00+00', '2026-12-07 06:12:00.341+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (186, 7, 5, '2026-12-10', '10:00:00', 'Persistent headache', 'CONFIRMED', 500.00, NULL, '2026-12-08 02:30:00+00', '2026-12-07 06:12:00.342+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (187, 3, 3, '2026-12-10', '18:30:00', 'Child fever and cough', 'CONFIRMED', 700.00, NULL, '2026-12-09 09:30:00+00', '2026-12-07 06:12:00.342+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (188, 7, 7, '2026-12-10', '11:30:00', 'PCOS follow-up', 'CONFIRMED', 750.00, NULL, '2026-12-08 03:30:00+00', '2026-12-07 06:12:00.351+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (189, 5, 6, '2026-12-10', '11:30:00', 'Dizziness in the morning', 'CONFIRMED', 1000.00, NULL, '2026-12-06 05:30:00+00', '2026-12-07 06:12:00.352+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (190, 3, 5, '2026-12-11', '18:00:00', 'Fatigue and weakness', 'CONFIRMED', 500.00, NULL, '2026-12-07 11:30:00+00', '2026-12-07 06:12:00.354+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (191, 6, 12, '2026-12-11', '13:00:00', 'Knee pain while walking', 'CONFIRMED', 1100.00, NULL, '2026-12-10 09:30:00+00', '2026-12-07 06:12:00.355+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (192, 5, 4, '2026-12-11', '12:20:00', 'Neck stiffness', 'CONFIRMED', 900.00, NULL, '2026-12-07 12:30:00+00', '2026-12-07 06:12:00.356+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (193, 6, 11, '2026-12-11', '18:00:00', 'Acne flare-up on face', 'CONFIRMED', 450.00, NULL, '2026-12-08 13:30:00+00', '2026-12-07 06:12:00.356+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (194, 7, 1, '2026-12-11', '09:00:00', 'Chest pain since two days', 'CONFIRMED', 800.00, NULL, '2026-12-08 13:30:00+00', '2026-12-07 06:12:00.357+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (195, 2, 4, '2026-12-12', '12:20:00', 'Lower back pain', 'CONFIRMED', 900.00, NULL, '2026-12-10 13:30:00+00', '2026-12-07 06:12:00.358+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (196, 5, 9, '2026-12-12', '12:00:00', 'BP review and medication check', 'CONFIRMED', 650.00, NULL, '2026-12-10 14:30:00+00', '2026-12-07 06:12:00.358+00');
INSERT INTO public.appointments (id, patient_id, doctor_id, appointment_date, slot_time, reason, status, consultation_fee, cancel_reason, created_at, updated_at) VALUES (197, 6, 5, '2026-12-12', '17:00:00', 'Persistent headache', 'CONFIRMED', 500.00, NULL, '2026-12-10 14:30:00+00', '2026-12-07 06:12:00.359+00');


--
-- Data for Name: lab_tests; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.lab_tests (id, name, description, price, turnaround_hours, is_active) VALUES (1, 'Complete Blood Count (CBC)', 'Measures red cells, white cells, haemoglobin and platelets.', 350.00, 12, true);
INSERT INTO public.lab_tests (id, name, description, price, turnaround_hours, is_active) VALUES (2, 'Lipid Profile', 'Total cholesterol, HDL, LDL and triglycerides after fasting.', 600.00, 24, true);
INSERT INTO public.lab_tests (id, name, description, price, turnaround_hours, is_active) VALUES (3, 'HbA1c', 'Three month average blood glucose.', 450.00, 24, true);
INSERT INTO public.lab_tests (id, name, description, price, turnaround_hours, is_active) VALUES (4, 'Liver Function Test (LFT)', 'Enzymes and proteins that reflect liver health.', 700.00, 24, true);
INSERT INTO public.lab_tests (id, name, description, price, turnaround_hours, is_active) VALUES (5, 'Thyroid Profile (T3, T4, TSH)', 'Screens for hypo and hyperthyroidism.', 550.00, 36, true);
INSERT INTO public.lab_tests (id, name, description, price, turnaround_hours, is_active) VALUES (6, 'Vitamin D (25-OH)', 'Checks vitamin D deficiency.', 1200.00, 48, true);
INSERT INTO public.lab_tests (id, name, description, price, turnaround_hours, is_active) VALUES (7, 'Kidney Function Test (KFT)', 'Urea, creatinine and electrolytes.', 650.00, 24, true);
INSERT INTO public.lab_tests (id, name, description, price, turnaround_hours, is_active) VALUES (8, 'Urine Routine', 'Physical, chemical and microscopic urine examination.', 200.00, 8, true);


--
-- Data for Name: prescriptions; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.prescriptions (id, appointment_id, doctor_id, patient_id, diagnosis, notes, created_at, updated_at) VALUES (1, 1, 1, 1, 'Stage 1 hypertension', 'Avoid oily and spicy food. Walk for 30 minutes every day.', '2026-11-27 07:00:00+00', '2026-12-07 06:12:00.198+00');
INSERT INTO public.prescriptions (id, appointment_id, doctor_id, patient_id, diagnosis, notes, created_at, updated_at) VALUES (2, 2, 5, 1, 'Tension headache', 'Drink warm fluids and rest well. Review after 3 days if symptoms persist.', '2026-12-03 07:00:00+00', '2026-12-07 06:12:00.203+00');
INSERT INTO public.prescriptions (id, appointment_id, doctor_id, patient_id, diagnosis, notes, created_at, updated_at) VALUES (3, 5, 2, 1, 'Telogen effluvium', 'Take medicines after meals. Return immediately if symptoms worsen.', '2026-11-24 07:00:00+00', '2026-12-07 06:12:00.359+00');
INSERT INTO public.prescriptions (id, appointment_id, doctor_id, patient_id, diagnosis, notes, created_at, updated_at) VALUES (4, 10, 7, 4, 'Primary dysmenorrhea', 'Avoid oily and spicy food. Walk for 30 minutes every day.', '2026-11-24 07:00:00+00', '2026-12-07 06:12:00.361+00');
INSERT INTO public.prescriptions (id, appointment_id, doctor_id, patient_id, diagnosis, notes, created_at, updated_at) VALUES (5, 12, 7, 6, 'Primary dysmenorrhea', 'Take medicines after meals. Return immediately if symptoms worsen.', '2026-11-24 07:00:00+00', '2026-12-07 06:12:00.362+00');
INSERT INTO public.prescriptions (id, appointment_id, doctor_id, patient_id, diagnosis, notes, created_at, updated_at) VALUES (6, 14, 10, 6, 'Acute gastritis', 'Maintain a sleep schedule and stay hydrated. Follow up in two weeks.', '2026-11-24 07:00:00+00', '2026-12-07 06:12:00.363+00');
INSERT INTO public.prescriptions (id, appointment_id, doctor_id, patient_id, diagnosis, notes, created_at, updated_at) VALUES (7, 18, 2, 5, 'Acne vulgaris', 'Drink warm fluids and rest well. Review after 3 days if symptoms persist.', '2026-11-25 07:00:00+00', '2026-12-07 06:12:00.364+00');
INSERT INTO public.prescriptions (id, appointment_id, doctor_id, patient_id, diagnosis, notes, created_at, updated_at) VALUES (8, 20, 9, 2, 'Dyslipidemia', 'Drink warm fluids and rest well. Review after 3 days if symptoms persist.', '2026-11-25 07:00:00+00', '2026-12-07 06:12:00.366+00');
INSERT INTO public.prescriptions (id, appointment_id, doctor_id, patient_id, diagnosis, notes, created_at, updated_at) VALUES (9, 21, 11, 8, 'Contact dermatitis', 'Take medicines after meals. Return immediately if symptoms worsen.', '2026-11-25 07:00:00+00', '2026-12-07 06:12:00.368+00');
INSERT INTO public.prescriptions (id, appointment_id, doctor_id, patient_id, diagnosis, notes, created_at, updated_at) VALUES (10, 30, 6, 8, 'Migraine without aura', 'Drink warm fluids and rest well. Review after 3 days if symptoms persist.', '2026-11-26 07:00:00+00', '2026-12-07 06:12:00.369+00');
INSERT INTO public.prescriptions (id, appointment_id, doctor_id, patient_id, diagnosis, notes, created_at, updated_at) VALUES (11, 32, 6, 2, 'Migraine without aura', 'Take medicines after meals. Return immediately if symptoms worsen.', '2026-11-26 07:00:00+00', '2026-12-07 06:12:00.37+00');
INSERT INTO public.prescriptions (id, appointment_id, doctor_id, patient_id, diagnosis, notes, created_at, updated_at) VALUES (12, 34, 10, 8, 'Tension headache', 'Avoid oily and spicy food. Walk for 30 minutes every day.', '2026-11-26 07:00:00+00', '2026-12-07 06:12:00.371+00');
INSERT INTO public.prescriptions (id, appointment_id, doctor_id, patient_id, diagnosis, notes, created_at, updated_at) VALUES (13, 42, 8, 1, 'Acute pharyngitis', 'Maintain a sleep schedule and stay hydrated. Follow up in two weeks.', '2026-11-27 07:00:00+00', '2026-12-07 06:12:00.373+00');
INSERT INTO public.prescriptions (id, appointment_id, doctor_id, patient_id, diagnosis, notes, created_at, updated_at) VALUES (14, 47, 10, 7, 'Acute gastritis', 'Drink warm fluids and rest well. Review after 3 days if symptoms persist.', '2026-11-27 07:00:00+00', '2026-12-07 06:12:00.374+00');
INSERT INTO public.prescriptions (id, appointment_id, doctor_id, patient_id, diagnosis, notes, created_at, updated_at) VALUES (15, 49, 11, 1, 'Acne vulgaris', 'Drink warm fluids and rest well. Review after 3 days if symptoms persist.', '2026-11-27 07:00:00+00', '2026-12-07 06:12:00.375+00');
INSERT INTO public.prescriptions (id, appointment_id, doctor_id, patient_id, diagnosis, notes, created_at, updated_at) VALUES (16, 51, 1, 3, 'Non-cardiac chest pain', 'Maintain a sleep schedule and stay hydrated. Follow up in two weeks.', '2026-11-28 07:00:00+00', '2026-12-07 06:12:00.376+00');
INSERT INTO public.prescriptions (id, appointment_id, doctor_id, patient_id, diagnosis, notes, created_at, updated_at) VALUES (17, 56, 6, 3, 'Migraine without aura', 'Maintain a sleep schedule and stay hydrated. Follow up in two weeks.', '2026-11-28 07:00:00+00', '2026-12-07 06:12:00.378+00');
INSERT INTO public.prescriptions (id, appointment_id, doctor_id, patient_id, diagnosis, notes, created_at, updated_at) VALUES (18, 62, 11, 8, 'Contact dermatitis', 'Avoid oily and spicy food. Walk for 30 minutes every day.', '2026-11-28 07:00:00+00', '2026-12-07 06:12:00.379+00');
INSERT INTO public.prescriptions (id, appointment_id, doctor_id, patient_id, diagnosis, notes, created_at, updated_at) VALUES (19, 66, 1, 4, 'Dyslipidemia', 'Maintain a sleep schedule and stay hydrated. Follow up in two weeks.', '2026-11-29 07:00:00+00', '2026-12-07 06:12:00.38+00');
INSERT INTO public.prescriptions (id, appointment_id, doctor_id, patient_id, diagnosis, notes, created_at, updated_at) VALUES (20, 67, 4, 1, 'Early osteoarthritis of the knee', 'Take medicines after meals. Return immediately if symptoms worsen.', '2026-11-29 07:00:00+00', '2026-12-07 06:12:00.381+00');
INSERT INTO public.prescriptions (id, appointment_id, doctor_id, patient_id, diagnosis, notes, created_at, updated_at) VALUES (21, 69, 4, 6, 'Early osteoarthritis of the knee', 'Take medicines after meals. Return immediately if symptoms worsen.', '2026-11-29 07:00:00+00', '2026-12-07 06:12:00.382+00');
INSERT INTO public.prescriptions (id, appointment_id, doctor_id, patient_id, diagnosis, notes, created_at, updated_at) VALUES (22, 70, 5, 6, 'Tension headache', 'Avoid oily and spicy food. Walk for 30 minutes every day.', '2026-11-29 07:00:00+00', '2026-12-07 06:12:00.384+00');
INSERT INTO public.prescriptions (id, appointment_id, doctor_id, patient_id, diagnosis, notes, created_at, updated_at) VALUES (23, 71, 5, 6, 'Tension headache', 'Maintain a sleep schedule and stay hydrated. Follow up in two weeks.', '2026-11-29 07:00:00+00', '2026-12-07 06:12:00.385+00');
INSERT INTO public.prescriptions (id, appointment_id, doctor_id, patient_id, diagnosis, notes, created_at, updated_at) VALUES (24, 72, 9, 5, 'Stage 1 hypertension', 'Drink warm fluids and rest well. Review after 3 days if symptoms persist.', '2026-11-29 07:00:00+00', '2026-12-07 06:12:00.386+00');
INSERT INTO public.prescriptions (id, appointment_id, doctor_id, patient_id, diagnosis, notes, created_at, updated_at) VALUES (25, 74, 1, 4, 'Dyslipidemia', 'Take medicines after meals. Return immediately if symptoms worsen.', '2026-11-30 07:00:00+00', '2026-12-07 06:12:00.387+00');
INSERT INTO public.prescriptions (id, appointment_id, doctor_id, patient_id, diagnosis, notes, created_at, updated_at) VALUES (26, 76, 2, 5, 'Telogen effluvium', 'Maintain a sleep schedule and stay hydrated. Follow up in two weeks.', '2026-11-30 07:00:00+00', '2026-12-07 06:12:00.388+00');
INSERT INTO public.prescriptions (id, appointment_id, doctor_id, patient_id, diagnosis, notes, created_at, updated_at) VALUES (27, 78, 4, 2, 'Mechanical low back pain', 'Take medicines after meals. Return immediately if symptoms worsen.', '2026-11-30 07:00:00+00', '2026-12-07 06:12:00.39+00');
INSERT INTO public.prescriptions (id, appointment_id, doctor_id, patient_id, diagnosis, notes, created_at, updated_at) VALUES (28, 79, 4, 8, 'Grade 1 ankle sprain', 'Avoid oily and spicy food. Walk for 30 minutes every day.', '2026-11-30 07:00:00+00', '2026-12-07 06:12:00.391+00');
INSERT INTO public.prescriptions (id, appointment_id, doctor_id, patient_id, diagnosis, notes, created_at, updated_at) VALUES (29, 81, 6, 8, 'Peripheral neuropathy', 'Maintain a sleep schedule and stay hydrated. Follow up in two weeks.', '2026-11-30 07:00:00+00', '2026-12-07 06:12:00.392+00');
INSERT INTO public.prescriptions (id, appointment_id, doctor_id, patient_id, diagnosis, notes, created_at, updated_at) VALUES (30, 82, 8, 2, 'Allergic rhinitis', 'Maintain a sleep schedule and stay hydrated. Follow up in two weeks.', '2026-11-30 07:00:00+00', '2026-12-07 06:12:00.394+00');
INSERT INTO public.prescriptions (id, appointment_id, doctor_id, patient_id, diagnosis, notes, created_at, updated_at) VALUES (31, 86, 10, 3, 'Tension headache', 'Maintain a sleep schedule and stay hydrated. Follow up in two weeks.', '2026-11-30 07:00:00+00', '2026-12-07 06:12:00.395+00');
INSERT INTO public.prescriptions (id, appointment_id, doctor_id, patient_id, diagnosis, notes, created_at, updated_at) VALUES (32, 90, 12, 6, 'Early osteoarthritis of the knee', 'Avoid oily and spicy food. Walk for 30 minutes every day.', '2026-11-30 07:00:00+00', '2026-12-07 06:12:00.396+00');
INSERT INTO public.prescriptions (id, appointment_id, doctor_id, patient_id, diagnosis, notes, created_at, updated_at) VALUES (33, 99, 10, 4, 'Acute gastritis', 'Avoid oily and spicy food. Walk for 30 minutes every day.', '2026-12-01 07:00:00+00', '2026-12-07 06:12:00.397+00');
INSERT INTO public.prescriptions (id, appointment_id, doctor_id, patient_id, diagnosis, notes, created_at, updated_at) VALUES (34, 105, 6, 5, 'Migraine without aura', 'Drink warm fluids and rest well. Review after 3 days if symptoms persist.', '2026-12-02 07:00:00+00', '2026-12-07 06:12:00.398+00');
INSERT INTO public.prescriptions (id, appointment_id, doctor_id, patient_id, diagnosis, notes, created_at, updated_at) VALUES (35, 106, 7, 6, 'Primary dysmenorrhea', 'Avoid oily and spicy food. Walk for 30 minutes every day.', '2026-12-02 07:00:00+00', '2026-12-07 06:12:00.4+00');
INSERT INTO public.prescriptions (id, appointment_id, doctor_id, patient_id, diagnosis, notes, created_at, updated_at) VALUES (36, 107, 7, 7, 'Primary dysmenorrhea', 'Drink warm fluids and rest well. Review after 3 days if symptoms persist.', '2026-12-02 07:00:00+00', '2026-12-07 06:12:00.401+00');
INSERT INTO public.prescriptions (id, appointment_id, doctor_id, patient_id, diagnosis, notes, created_at, updated_at) VALUES (37, 109, 10, 3, 'Viral fever', 'Maintain a sleep schedule and stay hydrated. Follow up in two weeks.', '2026-12-02 07:00:00+00', '2026-12-07 06:12:00.402+00');
INSERT INTO public.prescriptions (id, appointment_id, doctor_id, patient_id, diagnosis, notes, created_at, updated_at) VALUES (38, 112, 12, 6, 'Grade 1 ankle sprain', 'Take medicines after meals. Return immediately if symptoms worsen.', '2026-12-02 07:00:00+00', '2026-12-07 06:12:00.403+00');
INSERT INTO public.prescriptions (id, appointment_id, doctor_id, patient_id, diagnosis, notes, created_at, updated_at) VALUES (39, 113, 12, 7, 'Mechanical low back pain', 'Drink warm fluids and rest well. Review after 3 days if symptoms persist.', '2026-12-02 07:00:00+00', '2026-12-07 06:12:00.404+00');
INSERT INTO public.prescriptions (id, appointment_id, doctor_id, patient_id, diagnosis, notes, created_at, updated_at) VALUES (40, 114, 2, 4, 'Contact dermatitis', 'Drink warm fluids and rest well. Review after 3 days if symptoms persist.', '2026-12-03 07:00:00+00', '2026-12-07 06:12:00.405+00');
INSERT INTO public.prescriptions (id, appointment_id, doctor_id, patient_id, diagnosis, notes, created_at, updated_at) VALUES (41, 120, 7, 6, 'Primary dysmenorrhea', 'Take medicines after meals. Return immediately if symptoms worsen.', '2026-12-03 07:00:00+00', '2026-12-07 06:12:00.406+00');
INSERT INTO public.prescriptions (id, appointment_id, doctor_id, patient_id, diagnosis, notes, created_at, updated_at) VALUES (42, 126, 2, 1, 'Contact dermatitis', 'Avoid oily and spicy food. Walk for 30 minutes every day.', '2026-12-04 07:00:00+00', '2026-12-07 06:12:00.407+00');
INSERT INTO public.prescriptions (id, appointment_id, doctor_id, patient_id, diagnosis, notes, created_at, updated_at) VALUES (43, 127, 5, 4, 'Viral fever', 'Take medicines after meals. Return immediately if symptoms worsen.', '2026-12-04 07:00:00+00', '2026-12-07 06:12:00.408+00');
INSERT INTO public.prescriptions (id, appointment_id, doctor_id, patient_id, diagnosis, notes, created_at, updated_at) VALUES (44, 128, 7, 5, 'Polycystic ovary syndrome', 'Drink warm fluids and rest well. Review after 3 days if symptoms persist.', '2026-12-04 07:00:00+00', '2026-12-07 06:12:00.409+00');
INSERT INTO public.prescriptions (id, appointment_id, doctor_id, patient_id, diagnosis, notes, created_at, updated_at) VALUES (45, 129, 8, 4, 'Acute pharyngitis', 'Take medicines after meals. Return immediately if symptoms worsen.', '2026-12-04 07:00:00+00', '2026-12-07 06:12:00.411+00');
INSERT INTO public.prescriptions (id, appointment_id, doctor_id, patient_id, diagnosis, notes, created_at, updated_at) VALUES (46, 130, 8, 6, 'Acute pharyngitis', 'Drink warm fluids and rest well. Review after 3 days if symptoms persist.', '2026-12-04 07:00:00+00', '2026-12-07 06:12:00.412+00');
INSERT INTO public.prescriptions (id, appointment_id, doctor_id, patient_id, diagnosis, notes, created_at, updated_at) VALUES (47, 135, 11, 1, 'Contact dermatitis', 'Maintain a sleep schedule and stay hydrated. Follow up in two weeks.', '2026-12-04 07:00:00+00', '2026-12-07 06:12:00.414+00');
INSERT INTO public.prescriptions (id, appointment_id, doctor_id, patient_id, diagnosis, notes, created_at, updated_at) VALUES (48, 137, 1, 1, 'Dyslipidemia', 'Avoid oily and spicy food. Walk for 30 minutes every day.', '2026-12-05 07:00:00+00', '2026-12-07 06:12:00.415+00');
INSERT INTO public.prescriptions (id, appointment_id, doctor_id, patient_id, diagnosis, notes, created_at, updated_at) VALUES (49, 140, 5, 5, 'Viral fever', 'Drink warm fluids and rest well. Review after 3 days if symptoms persist.', '2026-12-05 07:00:00+00', '2026-12-07 06:12:00.416+00');
INSERT INTO public.prescriptions (id, appointment_id, doctor_id, patient_id, diagnosis, notes, created_at, updated_at) VALUES (50, 142, 6, 1, 'Migraine without aura', 'Maintain a sleep schedule and stay hydrated. Follow up in two weeks.', '2026-12-05 07:00:00+00', '2026-12-07 06:12:00.418+00');
INSERT INTO public.prescriptions (id, appointment_id, doctor_id, patient_id, diagnosis, notes, created_at, updated_at) VALUES (51, 143, 8, 1, 'Sinusitis', 'Avoid oily and spicy food. Walk for 30 minutes every day.', '2026-12-05 07:00:00+00', '2026-12-07 06:12:00.419+00');
INSERT INTO public.prescriptions (id, appointment_id, doctor_id, patient_id, diagnosis, notes, created_at, updated_at) VALUES (52, 148, 1, 3, 'Non-cardiac chest pain', 'Avoid oily and spicy food. Walk for 30 minutes every day.', '2026-12-06 07:00:00+00', '2026-12-07 06:12:00.42+00');
INSERT INTO public.prescriptions (id, appointment_id, doctor_id, patient_id, diagnosis, notes, created_at, updated_at) VALUES (53, 152, 9, 2, 'Stage 1 hypertension', 'Maintain a sleep schedule and stay hydrated. Follow up in two weeks.', '2026-12-06 07:00:00+00', '2026-12-07 06:12:00.421+00');
INSERT INTO public.prescriptions (id, appointment_id, doctor_id, patient_id, diagnosis, notes, created_at, updated_at) VALUES (54, 153, 11, 7, 'Contact dermatitis', 'Maintain a sleep schedule and stay hydrated. Follow up in two weeks.', '2026-12-06 07:00:00+00', '2026-12-07 06:12:00.422+00');
INSERT INTO public.prescriptions (id, appointment_id, doctor_id, patient_id, diagnosis, notes, created_at, updated_at) VALUES (55, 155, 1, 2, 'Non-cardiac chest pain', 'Drink warm fluids and rest well. Review after 3 days if symptoms persist.', '2026-12-07 07:00:00+00', '2026-12-07 06:12:00.423+00');


--
-- Data for Name: lab_bookings; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.lab_bookings (id, patient_id, lab_test_id, ordered_by_doctor_id, prescription_id, booking_date, status, price, result_summary, report_url, report_file, created_at, updated_at) VALUES (1, 1, 2, 1, 1, '2026-11-27', 'SAMPLE_COLLECTED', 600.00, NULL, NULL, NULL, '2026-12-07 06:12:00.202+00', '2026-12-07 06:12:00.202+00');
INSERT INTO public.lab_bookings (id, patient_id, lab_test_id, ordered_by_doctor_id, prescription_id, booking_date, status, price, result_summary, report_url, report_file, created_at, updated_at) VALUES (2, 1, 1, NULL, NULL, '2026-12-02', 'REPORT_READY', 350.00, 'Haemoglobin 13.4 g/dL, WBC 7,200 /cumm, Platelets 2.6 lakh /cumm. All parameters are within the normal reference range.', '/api/v1/lab-bookings/2/report', NULL, '2026-12-07 06:12:00.485+00', '2026-12-07 06:12:00.486+00');
INSERT INTO public.lab_bookings (id, patient_id, lab_test_id, ordered_by_doctor_id, prescription_id, booking_date, status, price, result_summary, report_url, report_file, created_at, updated_at) VALUES (3, 1, 6, NULL, NULL, '2026-12-08', 'BOOKED', 1200.00, NULL, NULL, NULL, '2026-12-07 06:12:00.487+00', '2026-12-07 06:12:00.487+00');
INSERT INTO public.lab_bookings (id, patient_id, lab_test_id, ordered_by_doctor_id, prescription_id, booking_date, status, price, result_summary, report_url, report_file, created_at, updated_at) VALUES (4, 2, 5, NULL, NULL, '2026-12-07', 'BOOKED', 550.00, NULL, NULL, NULL, '2026-12-07 06:12:00.487+00', '2026-12-07 06:12:00.487+00');
INSERT INTO public.lab_bookings (id, patient_id, lab_test_id, ordered_by_doctor_id, prescription_id, booking_date, status, price, result_summary, report_url, report_file, created_at, updated_at) VALUES (5, 3, 1, NULL, NULL, '2026-12-06', 'SAMPLE_COLLECTED', 350.00, NULL, NULL, NULL, '2026-12-07 06:12:00.487+00', '2026-12-07 06:12:00.487+00');
INSERT INTO public.lab_bookings (id, patient_id, lab_test_id, ordered_by_doctor_id, prescription_id, booking_date, status, price, result_summary, report_url, report_file, created_at, updated_at) VALUES (6, 5, 3, NULL, NULL, '2026-12-07', 'BOOKED', 450.00, NULL, NULL, NULL, '2026-12-07 06:12:00.487+00', '2026-12-07 06:12:00.487+00');


--
-- Data for Name: medicines; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.medicines (id, name, category, description, price, stock, expiry_date, is_active, created_at, updated_at) VALUES (1, 'Paracetamol 650', 'Fever & Pain', 'Relieves fever and mild to moderate pain.', 32.00, 120, '2028-05-30', true, '2026-12-07 06:12:00.188+00', '2026-12-07 06:12:00.188+00');
INSERT INTO public.medicines (id, name, category, description, price, stock, expiry_date, is_active, created_at, updated_at) VALUES (2, 'Cetirizine 10mg', 'Allergy', 'Antihistamine for allergies, sneezing and itching.', 18.00, 8, '2028-01-11', true, '2026-12-07 06:12:00.188+00', '2026-12-07 06:12:00.188+00');
INSERT INTO public.medicines (id, name, category, description, price, stock, expiry_date, is_active, created_at, updated_at) VALUES (3, 'Azithromycin 250', 'Antibiotic', 'Macrolide antibiotic for bacterial infections.', 145.00, 0, '2027-10-03', true, '2026-12-07 06:12:00.188+00', '2026-12-07 06:12:00.188+00');
INSERT INTO public.medicines (id, name, category, description, price, stock, expiry_date, is_active, created_at, updated_at) VALUES (4, 'Vitamin C 500mg', 'Supplements', 'Immunity support chewable tablets.', 60.00, 200, '2028-08-18', true, '2026-12-07 06:12:00.188+00', '2026-12-07 06:12:00.188+00');
INSERT INTO public.medicines (id, name, category, description, price, stock, expiry_date, is_active, created_at, updated_at) VALUES (5, 'Omeprazole 20mg', 'Gastro', 'Reduces stomach acid for acidity and reflux.', 55.00, 90, '2028-03-31', true, '2026-12-07 06:12:00.188+00', '2026-12-07 06:12:00.188+00');
INSERT INTO public.medicines (id, name, category, description, price, stock, expiry_date, is_active, created_at, updated_at) VALUES (6, 'Amoxicillin 500', 'Antibiotic', 'Broad spectrum penicillin antibiotic.', 98.00, 75, '2027-12-07', true, '2026-12-07 06:12:00.188+00', '2026-12-07 06:12:00.188+00');
INSERT INTO public.medicines (id, name, category, description, price, stock, expiry_date, is_active, created_at, updated_at) VALUES (7, 'Ibuprofen 400', 'Fever & Pain', 'Anti-inflammatory pain reliever.', 28.00, 150, '2028-04-20', true, '2026-12-07 06:12:00.188+00', '2026-12-07 06:12:00.188+00');
INSERT INTO public.medicines (id, name, category, description, price, stock, expiry_date, is_active, created_at, updated_at) VALUES (8, 'Atorvastatin 10mg', 'Cardiac', 'Lowers LDL cholesterol.', 110.00, 64, '2028-03-01', true, '2026-12-07 06:12:00.188+00', '2026-12-07 06:12:00.188+00');
INSERT INTO public.medicines (id, name, category, description, price, stock, expiry_date, is_active, created_at, updated_at) VALUES (9, 'Amlodipine 5mg', 'Cardiac', 'Calcium channel blocker for blood pressure.', 42.00, 88, '2028-05-10', true, '2026-12-07 06:12:00.188+00', '2026-12-07 06:12:00.188+00');
INSERT INTO public.medicines (id, name, category, description, price, stock, expiry_date, is_active, created_at, updated_at) VALUES (10, 'Metformin 500mg', 'Diabetes', 'First line therapy for type 2 diabetes.', 36.00, 140, '2028-08-08', true, '2026-12-07 06:12:00.188+00', '2026-12-07 06:12:00.188+00');
INSERT INTO public.medicines (id, name, category, description, price, stock, expiry_date, is_active, created_at, updated_at) VALUES (11, 'Pantoprazole 40mg', 'Gastro', 'Proton pump inhibitor for gastric ulcers.', 72.00, 5, '2028-01-01', true, '2026-12-07 06:12:00.188+00', '2026-12-07 06:12:00.188+00');
INSERT INTO public.medicines (id, name, category, description, price, stock, expiry_date, is_active, created_at, updated_at) VALUES (12, 'ORS Sachet', 'Hydration', 'Oral rehydration salts.', 22.00, 300, '2028-11-06', true, '2026-12-07 06:12:00.188+00', '2026-12-07 06:12:00.188+00');
INSERT INTO public.medicines (id, name, category, description, price, stock, expiry_date, is_active, created_at, updated_at) VALUES (13, 'Cough Syrup DX', 'Cold & Cough', 'Dextromethorphan based cough suppressant.', 95.00, 40, '2026-11-17', true, '2026-12-07 06:12:00.188+00', '2026-12-07 06:12:00.188+00');
INSERT INTO public.medicines (id, name, category, description, price, stock, expiry_date, is_active, created_at, updated_at) VALUES (14, 'Levocetirizine 5mg', 'Allergy', 'Non drowsy antihistamine.', 30.00, 110, '2026-12-22', true, '2026-12-07 06:12:00.188+00', '2026-12-07 06:12:00.188+00');
INSERT INTO public.medicines (id, name, category, description, price, stock, expiry_date, is_active, created_at, updated_at) VALUES (15, 'Calcium + Vitamin D3', 'Supplements', 'Bone health supplement.', 135.00, 95, '2028-06-19', true, '2026-12-07 06:12:00.188+00', '2026-12-07 06:12:00.188+00');
INSERT INTO public.medicines (id, name, category, description, price, stock, expiry_date, is_active, created_at, updated_at) VALUES (16, 'Diclofenac Gel', 'Fever & Pain', 'Topical gel for joint and muscle pain.', 85.00, 48, '2028-02-10', true, '2026-12-07 06:12:00.188+00', '2026-12-07 06:12:00.188+00');
INSERT INTO public.medicines (id, name, category, description, price, stock, expiry_date, is_active, created_at, updated_at) VALUES (17, 'Clotrimazole Cream', 'Skin Care', 'Antifungal cream for skin infections.', 68.00, 56, '2028-03-21', true, '2026-12-07 06:12:00.188+00', '2026-12-07 06:12:00.188+00');
INSERT INTO public.medicines (id, name, category, description, price, stock, expiry_date, is_active, created_at, updated_at) VALUES (18, 'Sumatriptan 50mg', 'Neuro', 'Acute treatment for migraine attacks.', 180.00, 30, '2028-01-21', true, '2026-12-07 06:12:00.188+00', '2026-12-07 06:12:00.188+00');
INSERT INTO public.medicines (id, name, category, description, price, stock, expiry_date, is_active, created_at, updated_at) VALUES (19, 'Montelukast 10mg', 'Respiratory', 'Prevents asthma and allergic rhinitis symptoms.', 125.00, 70, '2027-12-22', true, '2026-12-07 06:12:00.188+00', '2026-12-07 06:12:00.188+00');
INSERT INTO public.medicines (id, name, category, description, price, stock, expiry_date, is_active, created_at, updated_at) VALUES (20, 'Iron + Folic Acid', 'Supplements', 'Supports healthy haemoglobin levels.', 48.00, 160, '2028-07-19', true, '2026-12-07 06:12:00.188+00', '2026-12-07 06:12:00.188+00');
INSERT INTO public.medicines (id, name, category, description, price, stock, expiry_date, is_active, created_at, updated_at) VALUES (21, 'Zinc Syrup', 'Supplements', 'Pediatric zinc supplement.', 76.00, 9, '2027-11-22', true, '2026-12-07 06:12:00.188+00', '2026-12-07 06:12:00.188+00');
INSERT INTO public.medicines (id, name, category, description, price, stock, expiry_date, is_active, created_at, updated_at) VALUES (22, 'Salbutamol Inhaler', 'Respiratory', 'Fast acting bronchodilator.', 210.00, 24, '2028-02-20', true, '2026-12-07 06:12:00.188+00', '2026-12-07 06:12:00.188+00');


--
-- Data for Name: notifications; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.notifications (id, user_id, type, title, message, link, is_read, created_at) VALUES (1, 15, 'LAB', 'Lab report ready', 'Your Complete Blood Count (CBC) report is ready to download.', '/lab-tests', false, '2026-12-07 06:12:00.488+00');
INSERT INTO public.notifications (id, user_id, type, title, message, link, is_read, created_at) VALUES (2, 15, 'PRESCRIPTION', 'New prescription', 'Dr. Kavya Shah shared a prescription. You can order the medicines now.', '/prescriptions', false, '2026-12-07 06:12:00.488+00');
INSERT INTO public.notifications (id, user_id, type, title, message, link, is_read, created_at) VALUES (3, 15, 'APPOINTMENT', 'Appointment confirmed', 'Your follow-up with Dr. Kavya Shah is confirmed.', '/appointments', true, '2026-12-07 06:12:00.488+00');
INSERT INTO public.notifications (id, user_id, type, title, message, link, is_read, created_at) VALUES (4, 3, 'APPOINTMENT', 'Queue ready', 'You have 5 patients scheduled today.', '/appointments', false, '2026-12-07 06:12:00.488+00');
INSERT INTO public.notifications (id, user_id, type, title, message, link, is_read, created_at) VALUES (5, 1, 'SYSTEM', 'Low stock alert', 'Some medicines are running low. Review the pharmacy inventory.', '/medicines', false, '2026-12-07 06:12:00.488+00');


--
-- Data for Name: orders; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.orders (id, patient_id, prescription_id, total_amount, status, created_at, updated_at) VALUES (1, 1, 1, 212.00, 'DELIVERED', '2026-12-06 00:12:00.471+00', '2026-12-07 06:12:00.471+00');
INSERT INTO public.orders (id, patient_id, prescription_id, total_amount, status, created_at, updated_at) VALUES (2, 1, 2, 72.00, 'PENDING', '2026-12-07 04:12:00.473+00', '2026-12-07 06:12:00.474+00');
INSERT INTO public.orders (id, patient_id, prescription_id, total_amount, status, created_at, updated_at) VALUES (3, 1, 3, 186.00, 'DELIVERED', '2026-12-01 21:12:00.475+00', '2026-12-07 06:12:00.476+00');
INSERT INTO public.orders (id, patient_id, prescription_id, total_amount, status, created_at, updated_at) VALUES (4, 4, 4, 234.00, 'DELIVERED', '2026-12-01 08:12:00.477+00', '2026-12-07 06:12:00.477+00');
INSERT INTO public.orders (id, patient_id, prescription_id, total_amount, status, created_at, updated_at) VALUES (5, 6, 5, 68.00, 'DELIVERED', '2026-12-04 08:12:00.478+00', '2026-12-07 06:12:00.478+00');
INSERT INTO public.orders (id, patient_id, prescription_id, total_amount, status, created_at, updated_at) VALUES (6, 6, 6, 237.00, 'DELIVERED', '2026-12-03 15:12:00.479+00', '2026-12-07 06:12:00.479+00');
INSERT INTO public.orders (id, patient_id, prescription_id, total_amount, status, created_at, updated_at) VALUES (7, 5, 7, 311.00, 'DELIVERED', '2026-12-04 16:12:00.48+00', '2026-12-07 06:12:00.48+00');
INSERT INTO public.orders (id, patient_id, prescription_id, total_amount, status, created_at, updated_at) VALUES (8, 2, 8, 215.00, 'PENDING', '2026-12-06 18:12:00.481+00', '2026-12-07 06:12:00.482+00');
INSERT INTO public.orders (id, patient_id, prescription_id, total_amount, status, created_at, updated_at) VALUES (9, 8, 9, 419.00, 'PENDING', '2026-12-06 21:12:00.482+00', '2026-12-07 06:12:00.483+00');
INSERT INTO public.orders (id, patient_id, prescription_id, total_amount, status, created_at, updated_at) VALUES (10, 8, 10, 225.00, 'PENDING', '2026-12-06 20:12:00.483+00', '2026-12-07 06:12:00.484+00');
INSERT INTO public.orders (id, patient_id, prescription_id, total_amount, status, created_at, updated_at) VALUES (11, 2, 11, 350.00, 'CANCELLED', '2026-12-06 20:12:00.484+00', '2026-12-07 06:12:00.485+00');


--
-- Data for Name: order_items; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.order_items (id, order_id, medicine_id, quantity, price) VALUES (1, 1, 9, 1, 42.00);
INSERT INTO public.order_items (id, order_id, medicine_id, quantity, price) VALUES (2, 1, 8, 1, 110.00);
INSERT INTO public.order_items (id, order_id, medicine_id, quantity, price) VALUES (3, 1, 4, 1, 60.00);
INSERT INTO public.order_items (id, order_id, medicine_id, quantity, price) VALUES (4, 2, 1, 1, 32.00);
INSERT INTO public.order_items (id, order_id, medicine_id, quantity, price) VALUES (5, 2, 2, 1, 18.00);
INSERT INTO public.order_items (id, order_id, medicine_id, quantity, price) VALUES (6, 2, 12, 1, 22.00);
INSERT INTO public.order_items (id, order_id, medicine_id, quantity, price) VALUES (7, 3, 4, 2, 60.00);
INSERT INTO public.order_items (id, order_id, medicine_id, quantity, price) VALUES (8, 3, 12, 3, 22.00);
INSERT INTO public.order_items (id, order_id, medicine_id, quantity, price) VALUES (9, 4, 17, 2, 68.00);
INSERT INTO public.order_items (id, order_id, medicine_id, quantity, price) VALUES (10, 4, 21, 1, 76.00);
INSERT INTO public.order_items (id, order_id, medicine_id, quantity, price) VALUES (11, 4, 12, 1, 22.00);
INSERT INTO public.order_items (id, order_id, medicine_id, quantity, price) VALUES (12, 5, 10, 1, 36.00);
INSERT INTO public.order_items (id, order_id, medicine_id, quantity, price) VALUES (13, 5, 1, 1, 32.00);
INSERT INTO public.order_items (id, order_id, medicine_id, quantity, price) VALUES (14, 6, 21, 2, 76.00);
INSERT INTO public.order_items (id, order_id, medicine_id, quantity, price) VALUES (15, 6, 16, 1, 85.00);
INSERT INTO public.order_items (id, order_id, medicine_id, quantity, price) VALUES (16, 7, 7, 2, 28.00);
INSERT INTO public.order_items (id, order_id, medicine_id, quantity, price) VALUES (17, 7, 4, 1, 60.00);
INSERT INTO public.order_items (id, order_id, medicine_id, quantity, price) VALUES (18, 7, 16, 1, 85.00);
INSERT INTO public.order_items (id, order_id, medicine_id, quantity, price) VALUES (19, 7, 5, 2, 55.00);
INSERT INTO public.order_items (id, order_id, medicine_id, quantity, price) VALUES (20, 8, 19, 1, 125.00);
INSERT INTO public.order_items (id, order_id, medicine_id, quantity, price) VALUES (21, 8, 14, 3, 30.00);
INSERT INTO public.order_items (id, order_id, medicine_id, quantity, price) VALUES (22, 9, 5, 1, 55.00);
INSERT INTO public.order_items (id, order_id, medicine_id, quantity, price) VALUES (23, 9, 6, 3, 98.00);
INSERT INTO public.order_items (id, order_id, medicine_id, quantity, price) VALUES (24, 9, 9, 1, 42.00);
INSERT INTO public.order_items (id, order_id, medicine_id, quantity, price) VALUES (25, 9, 7, 1, 28.00);
INSERT INTO public.order_items (id, order_id, medicine_id, quantity, price) VALUES (26, 10, 5, 3, 55.00);
INSERT INTO public.order_items (id, order_id, medicine_id, quantity, price) VALUES (27, 10, 4, 1, 60.00);
INSERT INTO public.order_items (id, order_id, medicine_id, quantity, price) VALUES (28, 11, 3, 2, 145.00);
INSERT INTO public.order_items (id, order_id, medicine_id, quantity, price) VALUES (29, 11, 4, 1, 60.00);


--
-- Data for Name: prescription_items; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (1, 1, 9, '1 tab', 'Twice daily', '5 days', 10);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (2, 1, 8, 'Apply thin layer', 'Twice daily', '7 days', 1);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (3, 1, 4, '1 tab', 'Thrice daily', '3 days', 9);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (4, 2, 1, '1 tab', 'Thrice daily', '3 days', 9);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (5, 2, 2, 'Apply thin layer', 'Twice daily', '7 days', 1);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (6, 2, 12, 'Apply thin layer', 'Twice daily', '7 days', 1);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (7, 3, 4, '1 tab', 'Once at night', '10 days', 10);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (8, 3, 12, '1 tab', 'Once at night', '10 days', 10);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (9, 4, 17, '1 tab', 'Once at night', '10 days', 10);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (10, 4, 21, '1 tab', 'Once at night', '10 days', 10);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (11, 4, 12, '1 tab', 'Thrice daily', '3 days', 9);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (12, 5, 10, '5 ml', 'Twice daily', '5 days', 1);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (13, 5, 1, 'Apply thin layer', 'Twice daily', '7 days', 1);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (14, 6, 21, '1 tab', 'Once daily', '30 days', 30);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (15, 6, 16, '5 ml', 'Twice daily', '5 days', 1);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (16, 7, 7, '1 tab', 'Thrice daily', '3 days', 9);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (17, 7, 4, '5 ml', 'Twice daily', '5 days', 1);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (18, 7, 16, '1 tab', 'Once at night', '10 days', 10);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (19, 7, 5, '1 tab', 'Once daily', '30 days', 30);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (20, 8, 19, '1 tab', 'Once daily', '30 days', 30);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (21, 8, 14, '1 tab', 'Once daily', '30 days', 30);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (22, 9, 5, '5 ml', 'Twice daily', '5 days', 1);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (23, 9, 6, '1 tab', 'Once at night', '10 days', 10);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (24, 9, 9, 'Apply thin layer', 'Twice daily', '7 days', 1);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (25, 9, 7, 'Apply thin layer', 'Twice daily', '7 days', 1);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (26, 10, 5, '1 tab', 'Twice daily', '5 days', 10);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (27, 10, 4, 'Apply thin layer', 'Twice daily', '7 days', 1);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (28, 11, 3, '1 tab', 'Thrice daily', '3 days', 9);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (29, 11, 4, '5 ml', 'Twice daily', '5 days', 1);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (30, 12, 4, '1 tab', 'Thrice daily', '3 days', 9);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (31, 12, 5, 'Apply thin layer', 'Twice daily', '7 days', 1);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (32, 12, 20, '1 tab', 'Once daily', '30 days', 30);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (33, 12, 11, '1 tab', 'Twice daily', '5 days', 10);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (34, 13, 8, '5 ml', 'Twice daily', '5 days', 1);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (35, 13, 1, '5 ml', 'Twice daily', '5 days', 1);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (36, 13, 18, '1 tab', 'Once at night', '10 days', 10);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (37, 13, 17, '5 ml', 'Twice daily', '5 days', 1);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (38, 14, 1, '1 tab', 'Once daily', '30 days', 30);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (39, 14, 2, '5 ml', 'Twice daily', '5 days', 1);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (40, 15, 4, '1 tab', 'Once at night', '10 days', 10);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (41, 15, 1, '1 tab', 'Thrice daily', '3 days', 9);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (42, 15, 19, '1 tab', 'Once at night', '10 days', 10);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (43, 15, 14, '1 tab', 'Once daily', '30 days', 30);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (44, 16, 1, '1 tab', 'Once at night', '10 days', 10);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (45, 16, 21, '1 tab', 'Once at night', '10 days', 10);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (46, 16, 14, '1 tab', 'Twice daily', '5 days', 10);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (47, 16, 15, '1 tab', 'Once at night', '10 days', 10);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (48, 17, 11, '5 ml', 'Twice daily', '5 days', 1);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (49, 17, 14, '1 tab', 'Once at night', '10 days', 10);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (50, 17, 22, 'Apply thin layer', 'Twice daily', '7 days', 1);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (51, 17, 3, '1 tab', 'Once daily', '30 days', 30);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (52, 18, 8, '5 ml', 'Twice daily', '5 days', 1);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (53, 18, 4, '1 tab', 'Once at night', '10 days', 10);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (54, 18, 21, '1 tab', 'Once daily', '30 days', 30);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (55, 18, 3, '1 tab', 'Once daily', '30 days', 30);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (56, 19, 15, '5 ml', 'Twice daily', '5 days', 1);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (57, 19, 20, '1 tab', 'Thrice daily', '3 days', 9);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (58, 20, 12, '1 tab', 'Twice daily', '5 days', 10);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (59, 20, 14, 'Apply thin layer', 'Twice daily', '7 days', 1);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (60, 21, 6, '1 tab', 'Once at night', '10 days', 10);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (61, 21, 16, 'Apply thin layer', 'Twice daily', '7 days', 1);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (62, 21, 21, '1 tab', 'Once at night', '10 days', 10);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (63, 21, 4, '1 tab', 'Thrice daily', '3 days', 9);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (64, 22, 11, '1 tab', 'Once at night', '10 days', 10);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (65, 22, 14, '1 tab', 'Once daily', '30 days', 30);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (66, 22, 2, '1 tab', 'Twice daily', '5 days', 10);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (67, 23, 12, '1 tab', 'Twice daily', '5 days', 10);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (68, 23, 17, '1 tab', 'Thrice daily', '3 days', 9);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (69, 23, 8, '1 tab', 'Thrice daily', '3 days', 9);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (70, 24, 7, '1 tab', 'Once daily', '30 days', 30);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (71, 24, 16, 'Apply thin layer', 'Twice daily', '7 days', 1);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (72, 24, 18, '1 tab', 'Once at night', '10 days', 10);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (73, 25, 2, '1 tab', 'Thrice daily', '3 days', 9);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (74, 25, 10, '5 ml', 'Twice daily', '5 days', 1);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (75, 26, 1, '1 tab', 'Once at night', '10 days', 10);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (76, 26, 18, '5 ml', 'Twice daily', '5 days', 1);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (77, 26, 14, '1 tab', 'Once at night', '10 days', 10);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (78, 26, 11, '5 ml', 'Twice daily', '5 days', 1);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (79, 27, 10, 'Apply thin layer', 'Twice daily', '7 days', 1);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (80, 27, 22, 'Apply thin layer', 'Twice daily', '7 days', 1);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (81, 27, 12, '1 tab', 'Twice daily', '5 days', 10);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (82, 28, 21, '1 tab', 'Twice daily', '5 days', 10);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (83, 28, 14, '1 tab', 'Thrice daily', '3 days', 9);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (84, 28, 22, '1 tab', 'Thrice daily', '3 days', 9);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (85, 28, 19, '1 tab', 'Twice daily', '5 days', 10);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (86, 29, 1, '1 tab', 'Twice daily', '5 days', 10);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (87, 29, 15, 'Apply thin layer', 'Twice daily', '7 days', 1);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (88, 29, 2, '5 ml', 'Twice daily', '5 days', 1);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (89, 30, 4, '5 ml', 'Twice daily', '5 days', 1);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (90, 30, 8, '5 ml', 'Twice daily', '5 days', 1);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (91, 31, 20, '1 tab', 'Once daily', '30 days', 30);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (92, 31, 19, '5 ml', 'Twice daily', '5 days', 1);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (93, 32, 2, '1 tab', 'Thrice daily', '3 days', 9);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (94, 32, 12, '1 tab', 'Twice daily', '5 days', 10);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (95, 33, 1, '5 ml', 'Twice daily', '5 days', 1);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (96, 33, 7, '1 tab', 'Once daily', '30 days', 30);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (97, 34, 5, '1 tab', 'Twice daily', '5 days', 10);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (98, 34, 18, '1 tab', 'Twice daily', '5 days', 10);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (99, 34, 20, '1 tab', 'Once at night', '10 days', 10);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (100, 35, 11, '5 ml', 'Twice daily', '5 days', 1);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (101, 35, 14, '1 tab', 'Once daily', '30 days', 30);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (102, 35, 10, 'Apply thin layer', 'Twice daily', '7 days', 1);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (103, 35, 5, '1 tab', 'Once at night', '10 days', 10);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (104, 36, 2, '5 ml', 'Twice daily', '5 days', 1);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (105, 36, 4, 'Apply thin layer', 'Twice daily', '7 days', 1);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (106, 37, 22, '5 ml', 'Twice daily', '5 days', 1);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (107, 37, 14, '1 tab', 'Twice daily', '5 days', 10);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (108, 38, 7, 'Apply thin layer', 'Twice daily', '7 days', 1);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (109, 38, 16, '1 tab', 'Twice daily', '5 days', 10);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (110, 38, 18, '5 ml', 'Twice daily', '5 days', 1);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (111, 39, 1, '1 tab', 'Thrice daily', '3 days', 9);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (112, 39, 12, 'Apply thin layer', 'Twice daily', '7 days', 1);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (113, 40, 1, '1 tab', 'Twice daily', '5 days', 10);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (114, 40, 21, '1 tab', 'Twice daily', '5 days', 10);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (115, 41, 22, '1 tab', 'Thrice daily', '3 days', 9);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (116, 41, 16, '1 tab', 'Thrice daily', '3 days', 9);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (117, 42, 3, '1 tab', 'Once daily', '30 days', 30);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (118, 42, 4, 'Apply thin layer', 'Twice daily', '7 days', 1);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (119, 42, 10, 'Apply thin layer', 'Twice daily', '7 days', 1);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (120, 42, 14, '5 ml', 'Twice daily', '5 days', 1);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (121, 43, 22, '1 tab', 'Once at night', '10 days', 10);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (122, 43, 4, 'Apply thin layer', 'Twice daily', '7 days', 1);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (123, 43, 18, 'Apply thin layer', 'Twice daily', '7 days', 1);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (124, 44, 21, '5 ml', 'Twice daily', '5 days', 1);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (125, 44, 1, '1 tab', 'Twice daily', '5 days', 10);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (126, 44, 8, '1 tab', 'Once at night', '10 days', 10);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (127, 45, 1, '5 ml', 'Twice daily', '5 days', 1);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (128, 45, 11, 'Apply thin layer', 'Twice daily', '7 days', 1);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (129, 45, 7, '1 tab', 'Twice daily', '5 days', 10);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (130, 45, 16, '1 tab', 'Once at night', '10 days', 10);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (131, 46, 21, 'Apply thin layer', 'Twice daily', '7 days', 1);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (132, 46, 8, '1 tab', 'Once daily', '30 days', 30);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (133, 46, 7, 'Apply thin layer', 'Twice daily', '7 days', 1);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (134, 46, 17, '1 tab', 'Twice daily', '5 days', 10);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (135, 47, 5, '1 tab', 'Once at night', '10 days', 10);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (136, 47, 17, '1 tab', 'Once daily', '30 days', 30);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (137, 47, 16, '1 tab', 'Once daily', '30 days', 30);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (138, 48, 20, 'Apply thin layer', 'Twice daily', '7 days', 1);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (139, 48, 14, '5 ml', 'Twice daily', '5 days', 1);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (140, 49, 8, 'Apply thin layer', 'Twice daily', '7 days', 1);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (141, 49, 12, '1 tab', 'Once daily', '30 days', 30);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (142, 50, 16, '5 ml', 'Twice daily', '5 days', 1);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (143, 50, 1, '1 tab', 'Once daily', '30 days', 30);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (144, 50, 9, '1 tab', 'Thrice daily', '3 days', 9);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (145, 51, 1, 'Apply thin layer', 'Twice daily', '7 days', 1);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (146, 51, 17, '5 ml', 'Twice daily', '5 days', 1);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (147, 51, 19, '5 ml', 'Twice daily', '5 days', 1);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (148, 52, 22, '1 tab', 'Thrice daily', '3 days', 9);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (149, 52, 7, '1 tab', 'Twice daily', '5 days', 10);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (150, 52, 6, '1 tab', 'Once at night', '10 days', 10);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (151, 52, 12, '1 tab', 'Once at night', '10 days', 10);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (152, 53, 4, '5 ml', 'Twice daily', '5 days', 1);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (153, 53, 3, '1 tab', 'Twice daily', '5 days', 10);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (154, 53, 16, 'Apply thin layer', 'Twice daily', '7 days', 1);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (155, 54, 4, '1 tab', 'Twice daily', '5 days', 10);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (156, 54, 8, '1 tab', 'Once at night', '10 days', 10);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (157, 55, 19, '1 tab', 'Thrice daily', '3 days', 9);
INSERT INTO public.prescription_items (id, prescription_id, medicine_id, dose, frequency, duration, quantity) VALUES (158, 55, 18, '1 tab', 'Thrice daily', '3 days', 9);


--
-- Data for Name: reviews; Type: TABLE DATA; Schema: public; Owner: -
--

INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (1, 1, 1, 1, 5, 'On time and to the point. Treatment worked well.', '2026-11-27 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (2, 5, 1, 2, 5, 'Very thorough consultation, felt reassured.', '2026-12-03 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (3, 2, 1, 5, 4, 'Good experience overall, the wait was short.', '2026-11-24 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (4, 2, 4, 6, 5, 'On time and to the point. Treatment worked well.', '2026-11-24 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (5, 5, 8, 9, 5, 'Good experience overall, the wait was short.', '2026-11-24 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (6, 7, 4, 10, 4, 'Very thorough consultation, felt reassured.', '2026-11-24 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (7, 7, 7, 11, 5, 'Very thorough consultation, felt reassured.', '2026-11-24 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (8, 7, 6, 12, 4, 'Listened patiently and explained everything clearly.', '2026-11-24 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (9, 10, 3, 13, 5, 'Good experience overall, the wait was short.', '2026-11-24 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (10, 10, 6, 14, 5, 'Explained the medicines and side effects in detail.', '2026-11-24 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (11, 12, 8, 16, 4, 'Good experience overall, the wait was short.', '2026-11-24 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (12, 9, 5, 19, 4, 'Listened patiently and explained everything clearly.', '2026-11-25 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (13, 9, 2, 20, 5, 'Explained the medicines and side effects in detail.', '2026-11-25 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (14, 11, 8, 21, 4, 'Good experience overall, the wait was short.', '2026-11-25 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (15, 11, 3, 22, 5, 'Good experience overall, the wait was short.', '2026-11-25 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (16, 12, 2, 23, 5, 'Friendly and professional. Would recommend.', '2026-11-25 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (17, 12, 2, 24, 3, 'On time and to the point. Treatment worked well.', '2026-11-25 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (18, 3, 8, 27, 5, 'On time and to the point. Treatment worked well.', '2026-11-26 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (19, 3, 5, 28, 5, 'Listened patiently and explained everything clearly.', '2026-11-26 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (20, 6, 8, 30, 5, 'Explained the medicines and side effects in detail.', '2026-11-26 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (21, 6, 4, 31, 5, 'Very thorough consultation, felt reassured.', '2026-11-26 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (22, 10, 8, 34, 4, 'On time and to the point. Treatment worked well.', '2026-11-26 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (23, 11, 3, 35, 5, 'Very thorough consultation, felt reassured.', '2026-11-26 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (24, 2, 3, 37, 5, 'Listened patiently and explained everything clearly.', '2026-11-27 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (25, 2, 2, 39, 5, 'Very thorough consultation, felt reassured.', '2026-11-27 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (26, 6, 3, 41, 5, 'On time and to the point. Treatment worked well.', '2026-11-27 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (27, 8, 1, 42, 5, 'Listened patiently and explained everything clearly.', '2026-11-27 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (28, 9, 2, 45, 4, 'On time and to the point. Treatment worked well.', '2026-11-27 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (29, 10, 4, 46, 5, 'Explained the medicines and side effects in detail.', '2026-11-27 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (30, 10, 7, 47, 4, 'Good experience overall, the wait was short.', '2026-11-27 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (31, 11, 4, 50, 5, 'On time and to the point. Treatment worked well.', '2026-11-27 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (32, 1, 3, 51, 5, 'Good experience overall, the wait was short.', '2026-11-28 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (33, 2, 3, 54, 5, 'Good experience overall, the wait was short.', '2026-11-28 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (34, 6, 3, 56, 4, 'Very thorough consultation, felt reassured.', '2026-11-28 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (35, 8, 6, 60, 5, 'Explained the medicines and side effects in detail.', '2026-11-28 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (36, 11, 5, 63, 4, 'Very thorough consultation, felt reassured.', '2026-11-28 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (37, 1, 4, 64, 4, 'Very thorough consultation, felt reassured.', '2026-11-29 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (38, 4, 1, 67, 5, 'Explained the medicines and side effects in detail.', '2026-11-29 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (39, 4, 6, 69, 5, 'Very thorough consultation, felt reassured.', '2026-11-29 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (40, 9, 5, 72, 4, 'Good experience overall, the wait was short.', '2026-11-29 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (41, 11, 2, 73, 5, 'Good experience overall, the wait was short.', '2026-11-29 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (42, 1, 4, 74, 5, 'On time and to the point. Treatment worked well.', '2026-11-30 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (43, 1, 3, 75, 5, 'Explained the medicines and side effects in detail.', '2026-11-30 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (44, 2, 5, 76, 5, 'Explained the medicines and side effects in detail.', '2026-11-30 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (45, 6, 8, 81, 5, 'Friendly and professional. Would recommend.', '2026-11-30 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (46, 8, 2, 82, 5, 'Friendly and professional. Would recommend.', '2026-11-30 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (47, 10, 3, 86, 5, 'Very thorough consultation, felt reassured.', '2026-11-30 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (48, 11, 6, 88, 5, 'On time and to the point. Treatment worked well.', '2026-11-30 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (49, 11, 1, 89, 5, 'Listened patiently and explained everything clearly.', '2026-11-30 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (50, 1, 5, 94, 5, 'Very thorough consultation, felt reassured.', '2026-12-01 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (51, 2, 8, 96, 4, 'Explained the medicines and side effects in detail.', '2026-12-01 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (52, 8, 4, 98, 5, 'Good experience overall, the wait was short.', '2026-12-01 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (53, 10, 4, 99, 5, 'Very thorough consultation, felt reassured.', '2026-12-01 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (54, 3, 8, 101, 5, 'Very thorough consultation, felt reassured.', '2026-12-02 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (55, 7, 7, 107, 5, 'Listened patiently and explained everything clearly.', '2026-12-02 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (56, 8, 1, 108, 5, 'Friendly and professional. Would recommend.', '2026-12-02 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (57, 12, 7, 113, 5, 'On time and to the point. Treatment worked well.', '2026-12-02 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (58, 2, 1, 115, 4, 'Friendly and professional. Would recommend.', '2026-12-03 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (59, 2, 8, 116, 5, 'Very thorough consultation, felt reassured.', '2026-12-03 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (60, 7, 6, 120, 5, 'Very thorough consultation, felt reassured.', '2026-12-03 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (61, 8, 2, 122, 5, 'Listened patiently and explained everything clearly.', '2026-12-03 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (62, 8, 4, 129, 5, 'On time and to the point. Treatment worked well.', '2026-12-04 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (63, 8, 6, 130, 5, 'Explained the medicines and side effects in detail.', '2026-12-04 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (64, 1, 1, 137, 4, 'Listened patiently and explained everything clearly.', '2026-12-05 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (65, 5, 2, 138, 3, 'Very thorough consultation, felt reassured.', '2026-12-05 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (66, 1, 3, 147, 5, 'Good experience overall, the wait was short.', '2026-12-06 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (67, 1, 3, 148, 5, 'On time and to the point. Treatment worked well.', '2026-12-06 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (68, 5, 1, 150, 5, 'Explained the medicines and side effects in detail.', '2026-12-06 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (69, 9, 7, 151, 5, 'Very thorough consultation, felt reassured.', '2026-12-06 20:00:00+00');
INSERT INTO public.reviews (id, doctor_id, patient_id, appointment_id, rating, comment, created_at) VALUES (70, 9, 2, 152, 5, 'Friendly and professional. Would recommend.', '2026-12-06 20:00:00+00');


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
-- PostgreSQL database dump complete
--


