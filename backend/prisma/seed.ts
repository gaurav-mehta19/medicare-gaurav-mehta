import {
  AppointmentStatus,
  Gender,
  LabBookingStatus,
  NotificationType,
  OrderStatus,
  PrismaClient,
  Role,
} from '@prisma/client';
import bcrypt from 'bcryptjs';
import { API_PREFIX } from '../src/constants';
import type { Timings } from '../src/modules/doctors/schedule';
import { slotsForDate } from '../src/modules/doctors/schedule';
import { addDays, hospitalToday, toDbDate, toDbTime, zonedStartOfDay } from '../src/utils/datetime';

const createRandom = (seed: number) => () => {
  seed = (seed * 1664525 + 1013904223) % 4294967296;
  return seed / 4294967296;
};

const random = createRandom(20261207);
const pick = <T>(items: readonly T[]): T => items[Math.floor(random() * items.length)] as T;
const between = (min: number, max: number) => min + Math.floor(random() * (max - min + 1));
const sample = <T>(items: readonly T[], count: number) =>
  [...items].sort(() => random() - 0.5).slice(0, Math.min(count, items.length));

const session = (start: string, end: string) => ({ start, end });

const schedules: Record<string, Timings> = {
  everyday: {
    slotMinutes: 30,
    days: {
      mon: [session('09:00', '13:00'), session('16:00', '21:00')],
      tue: [session('09:00', '13:00'), session('16:00', '21:00')],
      wed: [session('09:00', '13:00'), session('16:00', '21:00')],
      thu: [session('09:00', '13:00'), session('16:00', '21:00')],
      fri: [session('09:00', '13:00'), session('16:00', '21:00')],
      sat: [session('09:00', '13:00'), session('16:00', '21:00')],
      sun: [session('10:00', '13:00')],
    },
  },
  sundayOff: {
    slotMinutes: 30,
    days: {
      mon: [session('10:00', '14:00'), session('17:00', '20:00')],
      tue: [session('10:00', '14:00'), session('17:00', '20:00')],
      wed: [session('10:00', '14:00'), session('17:00', '20:00')],
      thu: [session('10:00', '14:00'), session('17:00', '20:00')],
      fri: [session('10:00', '14:00'), session('17:00', '20:00')],
      sat: [session('10:00', '14:00')],
      sun: [],
    },
  },
  weekdays: {
    slotMinutes: 30,
    days: {
      mon: [session('09:00', '12:00'), session('15:00', '19:00')],
      tue: [session('09:00', '12:00'), session('15:00', '19:00')],
      wed: [session('09:00', '12:00'), session('15:00', '19:00')],
      thu: [session('09:00', '12:00'), session('15:00', '19:00')],
      fri: [session('09:00', '12:00'), session('15:00', '19:00')],
      sat: [],
      sun: [],
    },
  },
  alternate: {
    slotMinutes: 20,
    days: {
      mon: [session('11:00', '15:00'), session('18:00', '21:00')],
      tue: [],
      wed: [session('11:00', '15:00'), session('18:00', '21:00')],
      thu: [],
      fri: [session('11:00', '15:00'), session('18:00', '21:00')],
      sat: [session('10:00', '16:00')],
      sun: [session('10:00', '14:00')],
    },
  },
};

const specializations = [
  { name: 'Cardiologist', department: 'Cardiology', symptoms: 'chest pain, palpitations, high blood pressure, bp, heart, breathlessness, cholesterol' },
  { name: 'Dermatologist', department: 'Dermatology', symptoms: 'acne, rash, skin, itching, hair fall, eczema, pigmentation' },
  { name: 'Pediatrician', department: 'Pediatrics', symptoms: 'child fever, vaccination, baby, growth, child cough, newborn' },
  { name: 'Orthopedic', department: 'Orthopedics', symptoms: 'back pain, joint pain, fracture, knee pain, sprain, arthritis, neck pain' },
  { name: 'General Physician', department: 'General Medicine', symptoms: 'fever, cold, cough, headache, fatigue, flu, body ache, stomach ache, diabetes, weakness' },
  { name: 'Neurologist', department: 'Neurology', symptoms: 'migraine, seizure, numbness, dizziness, memory loss, tremor, vertigo' },
  { name: 'Gynecologist', department: 'Gynecology', symptoms: 'pregnancy, period pain, pcos, menopause, irregular periods' },
  { name: 'ENT Specialist', department: 'ENT', symptoms: 'ear pain, sore throat, sinus, hearing loss, tonsils, blocked nose' },
];

const doctors = [
  { name: 'Dr. Ananya Rao', email: 'dr.rao@medicare.in', phone: '9810000001', specialization: 'Cardiologist', qualifications: 'MBBS, MD (Cardiology)', experienceYears: 14, consultationFee: 800, schedule: 'everyday', bio: 'Senior cardiologist focused on preventive heart care, hypertension and lipid disorders. Believes every treatment plan should start with a conversation.' },
  { name: 'Dr. Vikram Khan', email: 'dr.khan@medicare.in', phone: '9810000002', specialization: 'Dermatologist', qualifications: 'MBBS, MD (Dermatology)', experienceYears: 9, consultationFee: 600, schedule: 'sundayOff', bio: 'Treats acne, eczema and hair disorders with evidence based protocols and minimal medication.' },
  { name: 'Dr. Meera Iyer', email: 'dr.iyer@medicare.in', phone: '9810000003', specialization: 'Pediatrician', qualifications: 'MBBS, DCH, MD (Pediatrics)', experienceYears: 12, consultationFee: 700, schedule: 'weekdays', bio: 'Pediatrician with a special interest in childhood nutrition, immunisation and developmental milestones.' },
  { name: 'Dr. Arjun Nair', email: 'dr.nair@medicare.in', phone: '9810000004', specialization: 'Orthopedic', qualifications: 'MBBS, MS (Orthopedics)', experienceYears: 11, consultationFee: 900, schedule: 'alternate', bio: 'Orthopedic surgeon handling sports injuries, joint pain and fracture management.' },
  { name: 'Dr. Kavya Shah', email: 'dr.shah@medicare.in', phone: '9810000005', specialization: 'General Physician', qualifications: 'MBBS, MD (Internal Medicine)', experienceYears: 7, consultationFee: 500, schedule: 'everyday', bio: 'Your first stop for fevers, infections, diabetes and lifestyle conditions.' },
  { name: 'Dr. Rohit Das', email: 'dr.das@medicare.in', phone: '9810000006', specialization: 'Neurologist', qualifications: 'MBBS, MD, DM (Neurology)', experienceYears: 15, consultationFee: 1000, schedule: 'sundayOff', bio: 'Neurologist experienced in migraine, epilepsy and movement disorders.' },
  { name: 'Dr. Sana Qureshi', email: 'dr.qureshi@medicare.in', phone: '9810000007', specialization: 'Gynecologist', qualifications: 'MBBS, MS (Obstetrics & Gynecology)', experienceYears: 10, consultationFee: 750, schedule: 'weekdays', bio: 'Supports women through pregnancy, PCOS management and preventive screening.' },
  { name: 'Dr. Nikhil Verma', email: 'dr.verma@medicare.in', phone: '9810000008', specialization: 'ENT Specialist', qualifications: 'MBBS, MS (ENT)', experienceYears: 6, consultationFee: 550, schedule: 'sundayOff', bio: 'ENT specialist for sinus, tonsil and hearing related concerns.' },
  { name: 'Dr. Farah Ali', email: 'dr.ali@medicare.in', phone: '9810000009', specialization: 'Cardiologist', qualifications: 'MBBS, DNB (Cardiology)', experienceYears: 6, consultationFee: 650, schedule: 'alternate', bio: 'Cardiologist working on early detection of heart disease in young adults.' },
  { name: 'Dr. Suresh Menon', email: 'dr.menon@medicare.in', phone: '9810000010', specialization: 'General Physician', qualifications: 'MBBS, MD (General Medicine)', experienceYears: 20, consultationFee: 400, schedule: 'weekdays', bio: 'Family physician with two decades of experience across chronic and acute care.' },
  { name: 'Dr. Tanvi Kulkarni', email: 'dr.kulkarni@medicare.in', phone: '9810000011', specialization: 'Dermatologist', qualifications: 'MBBS, DDVL', experienceYears: 5, consultationFee: 450, schedule: 'everyday', bio: 'Dermatologist interested in pigmentation, allergies and pediatric skin care.' },
  { name: 'Dr. Imran Sheikh', email: 'dr.sheikh@medicare.in', phone: '9810000012', specialization: 'Orthopedic', qualifications: 'MBBS, MS, MCh (Orthopedics)', experienceYears: 18, consultationFee: 1100, schedule: 'sundayOff', bio: 'Joint replacement specialist who prefers conservative treatment wherever possible.' },
] as const;

const patients = [
  { name: 'Priya Patel', email: 'priya@medicare.in', phone: '9820000001', age: 28, gender: Gender.FEMALE, bloodGroup: 'B+', address: '14 Lake View Road, Pune', allergies: 'Penicillin', emergencyContact: '9820000101', joinedDaysAgo: 40 },
  { name: 'Aarav Sharma', email: 'aarav.sharma@example.com', phone: '9820000002', age: 35, gender: Gender.MALE, bloodGroup: 'O+', address: '22 MG Road, Bengaluru', allergies: null, emergencyContact: '9820000102', joinedDaysAgo: 36 },
  { name: 'Rohan Mehta', email: 'rohan.mehta@example.com', phone: '9820000003', age: 42, gender: Gender.MALE, bloodGroup: 'A+', address: '5 Marine Drive, Mumbai', allergies: 'Sulfa drugs', emergencyContact: '9820000103', joinedDaysAgo: 30 },
  { name: 'Sneha Reddy', email: 'sneha.reddy@example.com', phone: '9820000004', age: 31, gender: Gender.FEMALE, bloodGroup: 'AB+', address: '9 Jubilee Hills, Hyderabad', allergies: null, emergencyContact: '9820000104', joinedDaysAgo: 24 },
  { name: 'Kabir Singh', email: 'kabir.singh@example.com', phone: '9820000005', age: 52, gender: Gender.MALE, bloodGroup: 'B-', address: '31 Sector 17, Chandigarh', allergies: 'Dust, pollen', emergencyContact: '9820000105', joinedDaysAgo: 18 },
  { name: 'Ishita Bose', email: 'ishita.bose@example.com', phone: '9820000006', age: 26, gender: Gender.FEMALE, bloodGroup: 'O-', address: '7 Park Street, Kolkata', allergies: null, emergencyContact: '9820000106', joinedDaysAgo: 5 },
  { name: 'Dev Malhotra', email: 'dev.malhotra@example.com', phone: '9820000007', age: 8, gender: Gender.MALE, bloodGroup: 'A-', address: '18 Civil Lines, Delhi', allergies: 'Peanuts', emergencyContact: '9820000107', joinedDaysAgo: 3 },
  { name: 'Nandini Pillai', email: 'nandini.pillai@example.com', phone: '9820000008', age: 61, gender: Gender.FEMALE, bloodGroup: 'A+', address: '3 Beach Road, Kochi', allergies: null, emergencyContact: '9820000108', joinedDaysAgo: 1 },
];

const medicines = [
  { name: 'Paracetamol 650', category: 'Fever & Pain', price: 32, stock: 120, expiresInDays: 540, description: 'Relieves fever and mild to moderate pain.' },
  { name: 'Cetirizine 10mg', category: 'Allergy', price: 18, stock: 8, expiresInDays: 400, description: 'Antihistamine for allergies, sneezing and itching.' },
  { name: 'Azithromycin 250', category: 'Antibiotic', price: 145, stock: 0, expiresInDays: 300, description: 'Macrolide antibiotic for bacterial infections.' },
  { name: 'Vitamin C 500mg', category: 'Supplements', price: 60, stock: 200, expiresInDays: 620, description: 'Immunity support chewable tablets.' },
  { name: 'Omeprazole 20mg', category: 'Gastro', price: 55, stock: 90, expiresInDays: 480, description: 'Reduces stomach acid for acidity and reflux.' },
  { name: 'Amoxicillin 500', category: 'Antibiotic', price: 98, stock: 75, expiresInDays: 365, description: 'Broad spectrum penicillin antibiotic.' },
  { name: 'Ibuprofen 400', category: 'Fever & Pain', price: 28, stock: 150, expiresInDays: 500, description: 'Anti-inflammatory pain reliever.' },
  { name: 'Atorvastatin 10mg', category: 'Cardiac', price: 110, stock: 64, expiresInDays: 450, description: 'Lowers LDL cholesterol.' },
  { name: 'Amlodipine 5mg', category: 'Cardiac', price: 42, stock: 88, expiresInDays: 520, description: 'Calcium channel blocker for blood pressure.' },
  { name: 'Metformin 500mg', category: 'Diabetes', price: 36, stock: 140, expiresInDays: 610, description: 'First line therapy for type 2 diabetes.' },
  { name: 'Pantoprazole 40mg', category: 'Gastro', price: 72, stock: 5, expiresInDays: 390, description: 'Proton pump inhibitor for gastric ulcers.' },
  { name: 'ORS Sachet', category: 'Hydration', price: 22, stock: 300, expiresInDays: 700, description: 'Oral rehydration salts.' },
  { name: 'Cough Syrup DX', category: 'Cold & Cough', price: 95, stock: 40, expiresInDays: -20, description: 'Dextromethorphan based cough suppressant.' },
  { name: 'Levocetirizine 5mg', category: 'Allergy', price: 30, stock: 110, expiresInDays: 15, description: 'Non drowsy antihistamine.' },
  { name: 'Calcium + Vitamin D3', category: 'Supplements', price: 135, stock: 95, expiresInDays: 560, description: 'Bone health supplement.' },
  { name: 'Diclofenac Gel', category: 'Fever & Pain', price: 85, stock: 48, expiresInDays: 430, description: 'Topical gel for joint and muscle pain.' },
  { name: 'Clotrimazole Cream', category: 'Skin Care', price: 68, stock: 56, expiresInDays: 470, description: 'Antifungal cream for skin infections.' },
  { name: 'Sumatriptan 50mg', category: 'Neuro', price: 180, stock: 30, expiresInDays: 410, description: 'Acute treatment for migraine attacks.' },
  { name: 'Montelukast 10mg', category: 'Respiratory', price: 125, stock: 70, expiresInDays: 380, description: 'Prevents asthma and allergic rhinitis symptoms.' },
  { name: 'Iron + Folic Acid', category: 'Supplements', price: 48, stock: 160, expiresInDays: 590, description: 'Supports healthy haemoglobin levels.' },
  { name: 'Zinc Syrup', category: 'Supplements', price: 76, stock: 9, expiresInDays: 350, description: 'Pediatric zinc supplement.' },
  { name: 'Salbutamol Inhaler', category: 'Respiratory', price: 210, stock: 24, expiresInDays: 440, description: 'Fast acting bronchodilator.' },
];

const labTests = [
  { name: 'Complete Blood Count (CBC)', description: 'Measures red cells, white cells, haemoglobin and platelets.', price: 350, turnaroundHours: 12 },
  { name: 'Lipid Profile', description: 'Total cholesterol, HDL, LDL and triglycerides after fasting.', price: 600, turnaroundHours: 24 },
  { name: 'HbA1c', description: 'Three month average blood glucose.', price: 450, turnaroundHours: 24 },
  { name: 'Liver Function Test (LFT)', description: 'Enzymes and proteins that reflect liver health.', price: 700, turnaroundHours: 24 },
  { name: 'Thyroid Profile (T3, T4, TSH)', description: 'Screens for hypo and hyperthyroidism.', price: 550, turnaroundHours: 36 },
  { name: 'Vitamin D (25-OH)', description: 'Checks vitamin D deficiency.', price: 1200, turnaroundHours: 48 },
  { name: 'Kidney Function Test (KFT)', description: 'Urea, creatinine and electrolytes.', price: 650, turnaroundHours: 24 },
  { name: 'Urine Routine', description: 'Physical, chemical and microscopic urine examination.', price: 200, turnaroundHours: 8 },
];

const visitReasons: Record<string, string[]> = {
  Cardiologist: ['Chest pain since two days', 'BP review and medication check', 'Palpitations while climbing stairs', 'Follow-up after ECG'],
  Dermatologist: ['Acne flare-up on face', 'Itchy rash on forearm', 'Hair fall for three months', 'Dry skin and eczema'],
  Pediatrician: ['Child fever and cough', 'Vaccination visit', 'Poor appetite in toddler', 'Growth check-up'],
  Orthopedic: ['Lower back pain', 'Knee pain while walking', 'Ankle sprain follow-up', 'Neck stiffness'],
  'General Physician': ['Fever and cold', 'Persistent headache', 'Fatigue and weakness', 'Stomach ache and acidity'],
  Neurologist: ['Recurring migraine', 'Tingling in fingers', 'Dizziness in the morning', 'Sleep disturbance'],
  Gynecologist: ['Irregular periods', 'PCOS follow-up', 'Routine check-up', 'Period pain'],
  'ENT Specialist': ['Sore throat for a week', 'Blocked nose and sinus pressure', 'Ear pain', 'Ringing in the ears'],
};

const diagnoses: Record<string, string[]> = {
  Cardiologist: ['Stage 1 hypertension', 'Dyslipidemia', 'Non-cardiac chest pain'],
  Dermatologist: ['Acne vulgaris', 'Contact dermatitis', 'Telogen effluvium'],
  Pediatrician: ['Viral upper respiratory infection', 'Nutritional deficiency'],
  Orthopedic: ['Mechanical low back pain', 'Early osteoarthritis of the knee', 'Grade 1 ankle sprain'],
  'General Physician': ['Viral fever', 'Acute gastritis', 'Tension headache'],
  Neurologist: ['Migraine without aura', 'Peripheral neuropathy'],
  Gynecologist: ['Polycystic ovary syndrome', 'Primary dysmenorrhea'],
  'ENT Specialist': ['Acute pharyngitis', 'Allergic rhinitis', 'Sinusitis'],
};

const dosing = [
  { dose: '1 tab', frequency: 'Twice daily', duration: '5 days', quantity: 10 },
  { dose: '1 tab', frequency: 'Once at night', duration: '10 days', quantity: 10 },
  { dose: '1 tab', frequency: 'Thrice daily', duration: '3 days', quantity: 9 },
  { dose: '1 tab', frequency: 'Once daily', duration: '30 days', quantity: 30 },
  { dose: '5 ml', frequency: 'Twice daily', duration: '5 days', quantity: 1 },
  { dose: 'Apply thin layer', frequency: 'Twice daily', duration: '7 days', quantity: 1 },
];

const advice = [
  'Drink warm fluids and rest well. Review after 3 days if symptoms persist.',
  'Avoid oily and spicy food. Walk for 30 minutes every day.',
  'Take medicines after meals. Return immediately if symptoms worsen.',
  'Maintain a sleep schedule and stay hydrated. Follow up in two weeks.',
];

const reviewComments = [
  'Listened patiently and explained everything clearly.',
  'Very thorough consultation, felt reassured.',
  'On time and to the point. Treatment worked well.',
  'Friendly and professional. Would recommend.',
  'Explained the medicines and side effects in detail.',
  'Good experience overall, the wait was short.',
];

const demoPasswords = { admin: 'admin123', doctor: 'doctor123', patient: 'patient123', pharmacist: 'pharma123' };

export const seedDatabase = async (prisma: PrismaClient, options: { bcryptRounds?: number } = {}) => {
  const today = hospitalToday();
  const rounds = options.bcryptRounds ?? 10;
  const hashes = {
    admin: await bcrypt.hash(demoPasswords.admin, rounds),
    doctor: await bcrypt.hash(demoPasswords.doctor, rounds),
    patient: await bcrypt.hash(demoPasswords.patient, rounds),
    pharmacist: await bcrypt.hash(demoPasswords.pharmacist, rounds),
  };
  const daysAgo = (days: number, hour = 10) => new Date(zonedStartOfDay(addDays(today, -days)).getTime() + hour * 3_600_000);

  await prisma.$executeRawUnsafe(`
    TRUNCATE TABLE notifications, reviews, lab_bookings, lab_tests, order_items, orders, prescription_items,
      prescriptions, appointments, medicines, patients, doctors, specializations, refresh_tokens, users
    RESTART IDENTITY CASCADE
  `);

  await prisma.specialization.createMany({ data: specializations });

  const admin = await prisma.user.create({
    data: { name: 'Aditi Kapoor', email: 'admin@medicare.in', phone: '9800000001', role: Role.ADMIN, passwordHash: hashes.admin, createdAt: daysAgo(60) },
  });
  await prisma.user.create({
    data: { name: 'Manoj Pharma', email: 'pharma@medicare.in', phone: '9800000002', role: Role.PHARMACIST, passwordHash: hashes.pharmacist, createdAt: daysAgo(55) },
  });

  const doctorRecords = [];
  for (const doctor of doctors) {
    const { name, email, phone, schedule, specialization, ...profile } = doctor;
    doctorRecords.push({
      ...(await prisma.doctor.create({
        data: {
          ...profile,
          timings: schedules[schedule] as Timings,
          specializationRef: { connect: { name: specialization } },
          user: { create: { name, email, phone, role: Role.DOCTOR, passwordHash: hashes.doctor, createdAt: daysAgo(50) } },
        },
      })),
      name,
      timings: schedules[schedule] as Timings,
    });
  }

  const patientRecords = [];
  for (const patient of patients) {
    const { name, email, phone, joinedDaysAgo, ...profile } = patient;
    patientRecords.push({
      ...(await prisma.patient.create({
        data: {
          ...profile,
          user: { create: { name, email, phone, role: Role.PATIENT, passwordHash: hashes.patient, createdAt: daysAgo(joinedDaysAgo) } },
        },
      })),
      name,
    });
  }

  await prisma.medicine.createMany({
    data: medicines.map(({ expiresInDays, ...medicine }) => ({ ...medicine, expiryDate: toDbDate(addDays(today, expiresInDays)) })),
  });
  await prisma.labTest.createMany({ data: labTests });

  const medicineRecords = await prisma.medicine.findMany({ orderBy: { id: 'asc' } });
  const prescribable = medicineRecords.filter((medicine) => medicine.expiryDate > toDbDate(today));
  const labTestRecords = await prisma.labTest.findMany({ orderBy: { id: 'asc' } });
  const medicineByName = (name: string) => medicineRecords.find((medicine) => medicine.name === name)!;

  const [rao, khan, , , shah] = doctorRecords as [DoctorSeed, DoctorSeed, DoctorSeed, DoctorSeed, DoctorSeed];
  const [priya, aarav, rohan, sneha, kabir, ishita] = patientRecords as [PatientSeed, PatientSeed, PatientSeed, PatientSeed, PatientSeed, PatientSeed];
  type DoctorSeed = (typeof doctorRecords)[number];
  type PatientSeed = (typeof patientRecords)[number];

  const taken = new Set<string>();
  const reserve = (doctor: DoctorSeed, patient: PatientSeed, date: string, time: string) => {
    const doctorKey = `d${doctor.id}|${date}|${time}`;
    const patientKey = `p${patient.id}|${date}|${time}`;
    if (taken.has(doctorKey) || taken.has(patientKey)) return false;
    taken.add(doctorKey).add(patientKey);
    return true;
  };

  const workingDay = (doctor: DoctorSeed, offset: number, step: 1 | -1) => {
    let cursor = offset;
    while (slotsForDate(doctor.timings, addDays(today, cursor)).length === 0) cursor += step;
    return addDays(today, cursor);
  };

  const createAppointment = async (
    doctor: DoctorSeed,
    patient: PatientSeed,
    date: string,
    time: string,
    status: AppointmentStatus,
    reason?: string,
  ) => {
    if (!reserve(doctor, patient, date, time)) return null;
    const specialization = doctors.find((entry) => entry.name === doctor.name)!.specialization;
    return prisma.appointment.create({
      data: {
        doctorId: doctor.id,
        patientId: patient.id,
        appointmentDate: toDbDate(date),
        slotTime: toDbTime(time),
        reason: reason ?? pick(visitReasons[specialization]!),
        status,
        consultationFee: doctor.consultationFee,
        cancelReason: status === AppointmentStatus.CANCELLED ? 'Cancelled by patient' : null,
        createdAt: new Date(zonedStartOfDay(date).getTime() - between(1, 4) * 86_400_000 + between(8, 20) * 3_600_000),
      },
    });
  };

  const writePrescription = async (
    appointment: { id: number; doctorId: number; patientId: number; appointmentDate: Date },
    doctor: DoctorSeed,
    medicineNames?: string[],
    labTestNames: string[] = [],
  ) => {
    const specialization = doctors.find((entry) => entry.name === doctor.name)!.specialization;
    const chosen = medicineNames ? medicineNames.map(medicineByName) : sample(prescribable, between(2, 4));
    const prescription = await prisma.prescription.create({
      data: {
        appointmentId: appointment.id,
        doctorId: appointment.doctorId,
        patientId: appointment.patientId,
        diagnosis: pick(diagnoses[specialization]!),
        notes: pick(advice),
        createdAt: new Date(appointment.appointmentDate.getTime() + 7 * 3_600_000),
        items: { create: chosen.map((medicine) => ({ medicineId: medicine.id, ...pick(dosing) })) },
      },
      include: { items: true },
    });
    for (const testName of labTestNames) {
      const test = labTestRecords.find((entry) => entry.name === testName)!;
      await prisma.labBooking.create({
        data: {
          patientId: appointment.patientId,
          labTestId: test.id,
          orderedByDoctor: appointment.doctorId,
          prescriptionId: prescription.id,
          bookingDate: appointment.appointmentDate,
          price: test.price,
          status: LabBookingStatus.SAMPLE_COLLECTED,
        },
      });
    }
    return prescription;
  };

  const prescriptions: Awaited<ReturnType<typeof writePrescription>>[] = [];

  const priyaCardiac = await createAppointment(rao, priya, workingDay(rao, -10, -1), '11:00', AppointmentStatus.COMPLETED, 'Chest discomfort and high BP readings');
  const priyaGeneral = await createAppointment(shah, priya, workingDay(shah, -4, -1), '10:30', AppointmentStatus.COMPLETED, 'Fever and cold for three days');
  await createAppointment(khan, priya, workingDay(khan, -7, -1), '17:30', AppointmentStatus.CANCELLED, 'Skin rash on forearm');
  await createAppointment(shah, priya, workingDay(shah, 2, 1), '10:00', AppointmentStatus.CONFIRMED, 'Follow-up after viral fever');

  const priyaCardiacRx = await writePrescription(priyaCardiac!, rao, ['Amlodipine 5mg', 'Atorvastatin 10mg', 'Vitamin C 500mg'], ['Lipid Profile']);
  const priyaGeneralRx = await writePrescription(priyaGeneral!, shah, ['Paracetamol 650', 'Cetirizine 10mg', 'ORS Sachet']);
  prescriptions.push(priyaCardiacRx, priyaGeneralRx);

  const completedVisits: { id: number; doctorId: number; patientId: number; appointmentDate: Date; doctor: DoctorSeed }[] = [
    { ...priyaCardiac!, doctor: rao },
    { ...priyaGeneral!, doctor: shah },
  ];

  for (let offset = -13; offset <= -1; offset += 1) {
    const date = addDays(today, offset);
    for (const doctor of doctorRecords) {
      const slots = slotsForDate(doctor.timings, date);
      if (slots.length === 0 || random() > 0.62) continue;
      for (const time of sample(slots, between(1, 3))) {
        const roll = random();
        const status = roll < 0.82 ? AppointmentStatus.COMPLETED : roll < 0.91 ? AppointmentStatus.NO_SHOW : AppointmentStatus.CANCELLED;
        const appointment = await createAppointment(doctor, pick(patientRecords), date, time, status);
        if (appointment && status === AppointmentStatus.COMPLETED) completedVisits.push({ ...appointment, doctor });
      }
    }
  }

  const raoToday: [PatientSeed, string, AppointmentStatus, string][] = [
    [aarav, '09:00', AppointmentStatus.COMPLETED, 'Follow-up after ECG'],
    [rohan, '09:30', AppointmentStatus.CONFIRMED, 'BP review and medication check'],
    [sneha, '10:30', AppointmentStatus.CONFIRMED, 'Palpitations while climbing stairs'],
    [kabir, '11:30', AppointmentStatus.CONFIRMED, 'Chest pain since two days'],
    [ishita, '12:00', AppointmentStatus.CONFIRMED, 'Breathlessness on exertion'],
  ];
  for (const [patient, time, status, reason] of raoToday) {
    const appointment = await createAppointment(rao, patient, today, time, status, reason);
    if (appointment && status === AppointmentStatus.COMPLETED) completedVisits.push({ ...appointment, doctor: rao });
  }

  for (const doctor of doctorRecords.slice(1)) {
    const slots = slotsForDate(doctor.timings, today);
    for (const time of sample(slots, slots.length === 0 ? 0 : between(1, 2))) {
      await createAppointment(doctor, pick(patientRecords.slice(1)), today, time, AppointmentStatus.CONFIRMED);
    }
  }

  for (let offset = 1; offset <= 5; offset += 1) {
    const date = addDays(today, offset);
    for (const doctor of sample(doctorRecords, 5)) {
      const slots = slotsForDate(doctor.timings, date);
      if (slots.length > 0) await createAppointment(doctor, pick(patientRecords.slice(1)), date, pick(slots), AppointmentStatus.CONFIRMED);
    }
  }

  for (const visit of completedVisits.slice(2)) {
    if (random() < 0.45) prescriptions.push(await writePrescription(visit, visit.doctor));
  }

  const reviewed = new Map<number, number>();
  for (const visit of completedVisits) {
    const count = reviewed.get(visit.doctorId) ?? 0;
    if (count >= 2 && random() > 0.5) continue;
    reviewed.set(visit.doctorId, count + 1);
    await prisma.review.create({
      data: {
        appointmentId: visit.id,
        doctorId: visit.doctorId,
        patientId: visit.patientId,
        rating: random() < 0.68 ? 5 : random() < 0.8 ? 4 : 3,
        comment: pick(reviewComments),
        createdAt: new Date(visit.appointmentDate.getTime() + 20 * 3_600_000),
      },
    });
  }
  await prisma.$executeRawUnsafe(`
    UPDATE doctors d
    SET rating = COALESCE(r.average, 0), rating_count = COALESCE(r.total, 0)
    FROM (SELECT doc.id, ROUND(AVG(rv.rating), 1) AS average, COUNT(rv.id)::int AS total
          FROM doctors doc LEFT JOIN reviews rv ON rv.doctor_id = doc.id GROUP BY doc.id) r
    WHERE r.id = d.id
  `);

  const placeOrder = async (
    prescription: (typeof prescriptions)[number],
    status: OrderStatus,
    createdAt: Date,
  ) => {
    const lines = prescription.items.map((item) => {
      const medicine = medicineRecords.find((entry) => entry.id === item.medicineId)!;
      return { medicineId: medicine.id, quantity: Math.min(item.quantity, between(1, 3)), price: medicine.price };
    });
    await prisma.order.create({
      data: {
        patientId: prescription.patientId,
        prescriptionId: prescription.id,
        status,
        createdAt,
        totalAmount: lines.reduce((sum, line) => sum + Number(line.price) * line.quantity, 0),
        items: { create: lines },
      },
    });
  };

  const hoursAgo = (hours: number) => new Date(Date.now() - hours * 3_600_000);
  await placeOrder(priyaCardiacRx, OrderStatus.DELIVERED, hoursAgo(30));
  await placeOrder(priyaGeneralRx, OrderStatus.PENDING, hoursAgo(2));
  const otherPrescriptions = prescriptions.slice(2);
  for (const [index, prescription] of otherPrescriptions.slice(0, 9).entries()) {
    const status = index < 5 ? OrderStatus.DELIVERED : index < 8 ? OrderStatus.PENDING : OrderStatus.CANCELLED;
    await placeOrder(prescription, status, hoursAgo(index < 5 ? between(40, 150) : between(3, 28)));
  }

  const cbc = labTestRecords[0]!;
  const thyroid = labTestRecords[4]!;
  const vitaminD = labTestRecords[5]!;
  const priyaReport = await prisma.labBooking.create({
    data: {
      patientId: priya.id,
      labTestId: cbc.id,
      bookingDate: toDbDate(addDays(today, -5)),
      price: cbc.price,
      status: LabBookingStatus.REPORT_READY,
      resultSummary: 'Haemoglobin 13.4 g/dL, WBC 7,200 /cumm, Platelets 2.6 lakh /cumm. All parameters are within the normal reference range.',
    },
  });
  await prisma.labBooking.update({
    where: { id: priyaReport.id },
    data: { reportUrl: `${API_PREFIX}/lab-bookings/${priyaReport.id}/report` },
  });
  await prisma.labBooking.createMany({
    data: [
      { patientId: priya.id, labTestId: vitaminD.id, bookingDate: toDbDate(addDays(today, 1)), price: vitaminD.price, status: LabBookingStatus.BOOKED },
      { patientId: aarav.id, labTestId: thyroid.id, bookingDate: toDbDate(today), price: thyroid.price, status: LabBookingStatus.BOOKED },
      { patientId: rohan.id, labTestId: cbc.id, bookingDate: toDbDate(addDays(today, -1)), price: cbc.price, status: LabBookingStatus.SAMPLE_COLLECTED },
      { patientId: kabir.id, labTestId: labTestRecords[2]!.id, bookingDate: toDbDate(today), price: labTestRecords[2]!.price, status: LabBookingStatus.BOOKED },
    ],
  });

  await prisma.notification.createMany({
    data: [
      { userId: priya.userId, type: NotificationType.LAB, title: 'Lab report ready', message: 'Your Complete Blood Count (CBC) report is ready to download.', link: '/lab-tests' },
      { userId: priya.userId, type: NotificationType.PRESCRIPTION, title: 'New prescription', message: `${shah.name} shared a prescription. You can order the medicines now.`, link: '/prescriptions' },
      { userId: priya.userId, type: NotificationType.APPOINTMENT, title: 'Appointment confirmed', message: `Your follow-up with ${shah.name} is confirmed.`, link: '/appointments', isRead: true },
      { userId: rao.userId, type: NotificationType.APPOINTMENT, title: 'Queue ready', message: `You have ${raoToday.length} patients scheduled today.`, link: '/appointments' },
      { userId: admin.id, type: NotificationType.SYSTEM, title: 'Low stock alert', message: 'Some medicines are running low. Review the pharmacy inventory.', link: '/medicines' },
    ],
  });

  const counts = {
    users: await prisma.user.count(),
    doctors: await prisma.doctor.count(),
    patients: await prisma.patient.count(),
    medicines: await prisma.medicine.count(),
    labTests: await prisma.labTest.count(),
    appointments: await prisma.appointment.count(),
    prescriptions: await prisma.prescription.count(),
    orders: await prisma.order.count(),
    labBookings: await prisma.labBooking.count(),
    reviews: await prisma.review.count(),
  };
  return { today, counts };
};

if (require.main === module) {
  const prisma = new PrismaClient();
  const onlyIfEmpty = process.argv.includes('--if-empty');
  prisma.user
    .count()
    .then((existingUsers) => {
      if (onlyIfEmpty && existingUsers > 0) {
        console.log(`Database already has ${existingUsers} users, skipping seed`);
        return;
      }
      return seedDatabase(prisma).then(({ today, counts }) => {
        console.log(`Seeded MediCare relative to ${today}`);
        console.table(counts);
      });
    })
    .catch((error) => {
      console.error('Seeding failed', error);
      process.exitCode = 1;
    })
    .finally(() => prisma.$disconnect());
}
