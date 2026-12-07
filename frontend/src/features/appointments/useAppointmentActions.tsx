import { useState } from 'react';
import { appointmentApi, queryKeys } from '@/api';
import { ConfirmDialog } from '@/components/ui';
import { useApiMutation } from '@/hooks/useApiMutation';
import { formatTime } from '@/lib/format';
import type { Appointment } from '@/types';
import { AppointmentDetailModal, CancelAppointmentDialog, RescheduleModal, ReviewModal } from './AppointmentDialogs';

type DialogKind = 'detail' | 'cancel' | 'reschedule' | 'review' | 'complete' | 'no-show';
type ActiveDialog = { kind: DialogKind; appointment: Appointment } | null;

export const useAppointmentActions = () => {
  const [active, setActive] = useState<ActiveDialog>(null);
  const close = () => setActive(null);
  const of = (kind: DialogKind) => (active?.kind === kind ? active.appointment : null);

  const setStatus = useApiMutation(({ id, status }: { id: number; status: 'COMPLETED' | 'NO_SHOW' }) => appointmentApi.setStatus(id, status), {
    invalidate: [queryKeys.appointments],
    onSuccess: close,
  });
  const visit = of('complete') ?? of('no-show');

  const dialogs = (
    <>
      <AppointmentDetailModal appointment={of('detail')} onClose={close} />
      <CancelAppointmentDialog appointment={of('cancel')} onClose={close} />
      <RescheduleModal appointment={of('reschedule')} onClose={close} />
      <ReviewModal appointment={of('review')} onClose={close} />
      <ConfirmDialog
        open={Boolean(visit)}
        onClose={close}
        onConfirm={() => visit && setStatus.mutate({ id: visit.id, status: active?.kind === 'complete' ? 'COMPLETED' : 'NO_SHOW' })}
        title={active?.kind === 'complete' ? 'Mark visit as completed?' : 'Mark as no-show?'}
        description={
          visit
            ? active?.kind === 'complete'
              ? `Confirm that ${visit.patient.name} was seen at ${formatTime(visit.time)}. You can write the prescription next.`
              : `Confirm that ${visit.patient.name} did not arrive for the ${formatTime(visit.time)} slot.`
            : ''
        }
        confirmLabel={active?.kind === 'complete' ? 'Mark completed' : 'Mark no-show'}
        tone={active?.kind === 'complete' ? 'primary' : 'danger'}
        loading={setStatus.isPending}
      />
    </>
  );

  return { open: (kind: DialogKind, appointment: Appointment) => setActive({ kind, appointment }), dialogs };
};
