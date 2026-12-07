import { useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { appointmentApi, queryKeys } from '@/api';
import { Avatar, Button, ConfirmDialog, DetailList, Modal, Rating, StarInput, StatusBadge, Textarea } from '@/components/ui';
import { useApiMutation } from '@/hooks/useApiMutation';
import { APPOINTMENT_STATUS } from '@/lib/constants';
import { formatCurrency, formatDate, formatDateTime, formatTime, titleCase } from '@/lib/format';
import type { Appointment } from '@/types';
import { SlotPicker, type SlotSelection } from './SlotPicker';

const invalidate = [queryKeys.appointments, queryKeys.doctors];

type DialogProps = { appointment: Appointment | null; onClose: () => void };

export const AppointmentDetailModal = ({ appointment, onClose, footer }: DialogProps & { footer?: React.ReactNode }) => (
  <Modal open={Boolean(appointment)} onClose={onClose} title={appointment ? `Appointment ${appointment.code}` : ''} description={appointment ? `Booked on ${formatDateTime(appointment.createdAt)}` : undefined} size="lg" footer={footer}>
    {appointment && (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 p-4">
          <div className="flex items-center gap-3">
            <Avatar name={appointment.doctor.name} />
            <div>
              <p className="text-sm font-semibold text-slate-900">{appointment.doctor.name}</p>
              <p className="text-xs text-slate-500">{appointment.doctor.specialization} &middot; {appointment.doctor.qualifications}</p>
            </div>
          </div>
          <StatusBadge status={appointment.status} map={APPOINTMENT_STATUS} />
        </div>
        <DetailList
          items={[
            ['Date', formatDate(appointment.date, 'EEEE, dd MMM yyyy')],
            ['Time', formatTime(appointment.time)],
            ['Patient', appointment.patient.name],
            ['Patient contact', appointment.patient.phone],
            ['Age / Gender', [appointment.patient.age ? `${appointment.patient.age} yrs` : null, appointment.patient.gender ? titleCase(appointment.patient.gender) : null].filter(Boolean).join(' / ')],
            ['Allergies', appointment.patient.allergies ?? 'None reported'],
            ['Consultation fee', formatCurrency(appointment.consultationFee)],
            ['Prescription', appointment.prescriptionId ? 'Available' : 'Not written yet'],
          ]}
        />
        <div>
          <p className="text-xs font-medium tracking-wide text-slate-500 uppercase">Reason for visit</p>
          <p className="mt-1 text-sm text-slate-800">{appointment.reason}</p>
        </div>
        {appointment.cancelReason && (
          <div className="rounded-lg border border-red-100 bg-red-50 px-3 py-2 text-sm text-red-700">Cancellation note: {appointment.cancelReason}</div>
        )}
        {appointment.review && (
          <div className="rounded-lg border border-amber-100 bg-amber-50/60 px-3 py-2">
            <Rating value={appointment.review.rating} />
            {appointment.review.comment && <p className="mt-1 text-sm text-slate-700">{appointment.review.comment}</p>}
          </div>
        )}
      </div>
    )}
  </Modal>
);

export const CancelAppointmentDialog = ({ appointment, onClose }: DialogProps) => {
  const [reason, setReason] = useState('');
  const cancel = useApiMutation(({ id, note }: { id: number; note: string }) => appointmentApi.cancel(id, note || undefined), {
    invalidate,
    onSuccess: () => {
      setReason('');
      onClose();
    },
  });

  return (
    <ConfirmDialog
      open={Boolean(appointment)}
      onClose={onClose}
      onConfirm={() => appointment && cancel.mutate({ id: appointment.id, note: reason.trim() })}
      title="Cancel this appointment?"
      description={appointment ? `Your slot with ${appointment.doctor.name} on ${formatDate(appointment.date)} at ${formatTime(appointment.time)} will be released for other patients.` : ''}
      confirmLabel="Cancel appointment"
      tone="danger"
      loading={cancel.isPending}
    >
      <Textarea wrapperClassName="mt-4" label="Reason (optional)" maxLength={300} value={reason} onChange={(event) => setReason(event.target.value)} placeholder="Let the clinic know why" />
    </ConfirmDialog>
  );
};

export const RescheduleModal = ({ appointment, onClose }: DialogProps) => {
  const queryClient = useQueryClient();
  const [selection, setSelection] = useState<SlotSelection | null>(null);
  const close = () => {
    setSelection(null);
    onClose();
  };
  const reschedule = useApiMutation(({ id, date, time }: { id: number; date: string; time: string }) => appointmentApi.reschedule(id, { date, time }), {
    invalidate,
    onSuccess: close,
    onError: () => {
      setSelection((current) => (current ? { ...current, time: null } : current));
      void queryClient.invalidateQueries({ queryKey: queryKeys.doctors });
    },
  });

  return (
    <Modal
      open={Boolean(appointment)}
      onClose={close}
      title="Reschedule appointment"
      description={appointment ? `Currently ${formatDate(appointment.date)} at ${formatTime(appointment.time)} with ${appointment.doctor.name}` : undefined}
      size="xl"
      footer={
        <>
          <Button variant="outline" onClick={close}>
            Keep current slot
          </Button>
          <Button
            disabled={!selection?.time}
            loading={reschedule.isPending}
            onClick={() => appointment && selection?.time && reschedule.mutate({ id: appointment.id, date: selection.date, time: selection.time })}
          >
            {selection?.time ? `Move to ${formatDate(selection.date, 'dd MMM')}, ${formatTime(selection.time)}` : 'Pick a new slot'}
          </Button>
        </>
      }
    >
      {appointment && <SlotPicker doctorId={appointment.doctor.id} value={selection} onChange={setSelection} />}
    </Modal>
  );
};

export const ReviewModal = ({ appointment, onClose }: DialogProps) => {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const close = () => {
    setRating(0);
    setComment('');
    onClose();
  };
  const review = useApiMutation(({ id }: { id: number }) => appointmentApi.review(id, { rating, comment: comment.trim() }), { invalidate, onSuccess: close });

  return (
    <Modal
      open={Boolean(appointment)}
      onClose={close}
      title="Rate your visit"
      description={appointment ? `${appointment.doctor.name} on ${formatDate(appointment.date)}` : undefined}
      size="sm"
      footer={
        <>
          <Button variant="outline" onClick={close}>
            Not now
          </Button>
          <Button disabled={rating === 0} loading={review.isPending} onClick={() => appointment && review.mutate({ id: appointment.id })}>
            Submit review
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        <StarInput value={rating} onChange={setRating} />
        <Textarea label="Share your experience (optional)" maxLength={500} value={comment} onChange={(event) => setComment(event.target.value)} placeholder="What went well? What could be better?" />
      </div>
    </Modal>
  );
};
