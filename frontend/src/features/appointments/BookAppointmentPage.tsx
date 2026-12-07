import { keepPreviousData, useQuery, useQueryClient } from '@tanstack/react-query';
import { ArrowLeft, CalendarCheck, CheckCircle2, CircleAlert } from 'lucide-react';
import { useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router';
import { appointmentApi, doctorApi, patientApi, queryKeys } from '@/api';
import { Async, Avatar, Button, buttonClass, Card, CardBody, CardHeader, DetailList, Rating, SearchInput, Select, Textarea } from '@/components/ui';
import { useCurrentUser } from '@/context/AuthContext';
import { useApiMutation } from '@/hooks/useApiMutation';
import { useDebounce } from '@/hooks/useDebounce';
import { cn } from '@/lib/cn';
import { ApiError } from '@/lib/http';
import { formatCurrency, formatDate, formatTime } from '@/lib/format';
import type { Appointment, Doctor } from '@/types';
import { SlotPicker, type SlotSelection } from './SlotPicker';

const steps = ['Doctor', 'Date & slot', 'Reason', 'Confirm'];

const Stepper = ({ current }: { current: number }) => (
  <ol className="mb-6 flex flex-wrap items-center gap-2 text-xs font-semibold">
    {steps.map((step, index) => (
      <li key={step} className="flex items-center gap-2">
        <span
          className={cn(
            'flex h-6 w-6 items-center justify-center rounded-full',
            index < current ? 'bg-brand-700 text-white' : index === current ? 'bg-brand-100 text-brand-800 ring-2 ring-brand-600' : 'bg-slate-200 text-slate-500',
          )}
        >
          {index < current ? <CheckCircle2 className="h-4 w-4" /> : index + 1}
        </span>
        <span className={index <= current ? 'text-slate-900' : 'text-slate-400'}>{step}</span>
        {index < steps.length - 1 && <span className="mx-1 h-px w-6 bg-slate-300 sm:w-10" aria-hidden />}
      </li>
    ))}
  </ol>
);

const Confirmation = ({ appointment, onBookAnother }: { appointment: Appointment; onBookAnother: () => void }) => (
  <Card className="mx-auto max-w-xl">
    <CardBody className="p-8 text-center">
      <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
        <CalendarCheck className="h-8 w-8" />
      </span>
      <h1 className="mt-5 text-2xl font-bold tracking-tight text-slate-900">Appointment confirmed</h1>
      <p className="mt-1 text-sm text-slate-500">A confirmation has been added to your notifications.</p>
      <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand-50 px-4 py-1.5 text-sm font-bold text-brand-800">Appointment ID: {appointment.code}</p>
      <div className="mt-6 rounded-xl bg-slate-50 p-5 text-left">
        <DetailList
          items={[
            ['Doctor', appointment.doctor.name],
            ['Speciality', appointment.doctor.specialization],
            ['Date', formatDate(appointment.date, 'EEEE, dd MMM yyyy')],
            ['Time', formatTime(appointment.time)],
            ['Patient', appointment.patient.name],
            ['Fee', formatCurrency(appointment.consultationFee)],
          ]}
        />
      </div>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link to="/appointments" className={buttonClass()}>
          View appointments
        </Link>
        <Button variant="outline" onClick={onBookAnother}>
          Book another slot
        </Button>
      </div>
    </CardBody>
  </Card>
);

const PatientPicker = ({ value, onChange }: { value: number | null; onChange: (patientId: number | null) => void }) => {
  const [search, setSearch] = useState('');
  const term = useDebounce(search.trim());
  const patients = useQuery({
    queryKey: [...queryKeys.patients, 'picker', term],
    queryFn: () => patientApi.list({ search: term, status: 'active', limit: 20 }),
    placeholderData: keepPreviousData,
  });

  return (
    <div className="space-y-2">
      <SearchInput value={search} onChange={setSearch} placeholder="Search patient by name, email or phone" className="sm:max-w-none" />
      <Select label="Booking for" required value={value ?? ''} onChange={(event) => onChange(event.target.value ? Number(event.target.value) : null)}>
        <option value="">{patients.isPending ? 'Loading patients' : 'Select a patient'}</option>
        {patients.data?.items.map((patient) => (
          <option key={patient.id} value={patient.id}>
            {patient.name} ({patient.phone ?? patient.email})
          </option>
        ))}
      </Select>
    </div>
  );
};

const BookingForm = ({ doctor }: { doctor: Doctor }) => {
  const user = useCurrentUser();
  const queryClient = useQueryClient();
  const [searchParams] = useSearchParams();
  const presetDate = searchParams.get('date');
  const [selection, setSelection] = useState<SlotSelection | null>(presetDate ? { date: presetDate, time: searchParams.get('time') } : null);
  const [reason, setReason] = useState('');
  const [reasonTouched, setReasonTouched] = useState(false);
  const [patientId, setPatientId] = useState<number | null>(null);
  const [conflict, setConflict] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<Appointment | null>(null);
  const isAdmin = user.role === 'ADMIN';

  const book = useApiMutation(appointmentApi.book, {
    invalidate: [queryKeys.appointments, queryKeys.doctors],
    successMessage: false,
    silentError: true,
    onSuccess: setConfirmed,
    onError: (error) => {
      setConflict(error instanceof Error ? error.message : 'Booking failed. Please try again.');
      if (error instanceof ApiError && error.status === 409) setSelection((current) => (current ? { ...current, time: null } : current));
      void queryClient.invalidateQueries({ queryKey: queryKeys.doctors });
    },
  });

  if (confirmed) {
    return (
      <Confirmation
        appointment={confirmed}
        onBookAnother={() => {
          setConfirmed(null);
          setSelection(null);
          setReason('');
          setReasonTouched(false);
        }}
      />
    );
  }

  const trimmedReason = reason.trim();
  const reasonError = reasonTouched && trimmedReason.length < 5 ? 'Describe the reason for your visit in at least 5 characters' : undefined;
  const ready = Boolean(selection?.time) && trimmedReason.length >= 5 && (!isAdmin || patientId !== null);
  const currentStep = !selection?.time ? 1 : trimmedReason.length < 5 ? 2 : 3;

  const submit = () => {
    setReasonTouched(true);
    setConflict(null);
    if (!ready || !selection?.time) return;
    book.mutate({ doctorId: doctor.id, date: selection.date, time: selection.time, reason: trimmedReason, patientId: isAdmin ? (patientId ?? undefined) : undefined });
  };

  return (
    <>
      <Stepper current={currentStep} />
      <div className="grid gap-6 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <Card>
          <CardHeader title="Select date and time" description="Slots are fetched live from the clinic. Booked slots are disabled." />
          <CardBody>
            <SlotPicker
              doctorId={doctor.id}
              value={selection}
              onChange={(next) => {
                setConflict(null);
                setSelection(next);
              }}
            />
          </CardBody>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardBody className="space-y-4">
              <div className="flex items-center gap-3">
                <Avatar name={doctor.name} size="lg" />
                <div className="min-w-0">
                  <p className="truncate font-semibold text-slate-900">{doctor.name}</p>
                  <p className="text-sm text-brand-700">{doctor.specialization}</p>
                  <Rating value={doctor.rating} count={doctor.ratingCount} />
                </div>
              </div>
              {isAdmin && <PatientPicker value={patientId} onChange={setPatientId} />}
              <Textarea
                label="Reason for visit"
                required
                rows={4}
                maxLength={500}
                placeholder="e.g. Chest pain since 2 days"
                value={reason}
                onChange={(event) => setReason(event.target.value)}
                onBlur={() => setReasonTouched(true)}
                error={reasonError}
                hint={`${reason.length}/500`}
              />
            </CardBody>
          </Card>

          <Card className="bg-navy-900 text-white">
            <CardBody className="space-y-4">
              <p className="text-xs font-semibold tracking-widest text-slate-400 uppercase">Booking summary</p>
              <dl className="space-y-2 text-sm">
                <div className="flex justify-between gap-3">
                  <dt className="text-slate-400">Doctor</dt>
                  <dd className="font-semibold">{doctor.name}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-slate-400">Date</dt>
                  <dd className="font-semibold">{selection?.date ? formatDate(selection.date, 'EEE, dd MMM yyyy') : 'Not selected'}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-slate-400">Time</dt>
                  <dd className="font-semibold">{selection?.time ? formatTime(selection.time) : 'Not selected'}</dd>
                </div>
                <div className="flex justify-between gap-3 border-t border-white/10 pt-2">
                  <dt className="text-slate-400">Consultation fee</dt>
                  <dd className="text-base font-bold">{formatCurrency(doctor.consultationFee)}</dd>
                </div>
              </dl>
              {conflict && (
                <div role="alert" className="flex gap-2 rounded-lg bg-red-500/15 px-3 py-2 text-sm font-medium text-red-200">
                  <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" />
                  {conflict}
                </div>
              )}
              <Button size="lg" fullWidth className="bg-brand-500 hover:bg-brand-400" loading={book.isPending} onClick={submit}>
                Confirm booking
              </Button>
              <p className="text-xs text-slate-400">Payment is collected at the clinic. The slot is blocked for other patients as soon as you confirm.</p>
            </CardBody>
          </Card>
        </div>
      </div>
    </>
  );
};

const BookAppointmentPage = () => {
  const doctorId = Number(useParams().doctorId);
  const doctor = useQuery({ queryKey: queryKeys.doctor(doctorId), queryFn: () => doctorApi.get(doctorId), enabled: Number.isInteger(doctorId) });

  return (
    <>
      <Link to={`/doctors/${doctorId}`} className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-800">
        <ArrowLeft className="h-4 w-4" />
        Back to doctor profile
      </Link>
      <Async query={doctor}>{(data) => <BookingForm doctor={data} />}</Async>
    </>
  );
};

export default BookAppointmentPage;
