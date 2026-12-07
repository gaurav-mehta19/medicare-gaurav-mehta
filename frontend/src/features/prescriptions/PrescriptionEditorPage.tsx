import { zodResolver } from '@hookform/resolvers/zod';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, FlaskConical, Plus, Save, Trash2 } from 'lucide-react';
import { useFieldArray, useForm } from 'react-hook-form';
import { Link, useNavigate, useParams } from 'react-router';
import { z } from 'zod';
import { appointmentApi, labApi, prescriptionApi, queryKeys } from '@/api';
import { Avatar, Badge, Button, buttonClass, Card, CardBody, CardHeader, Chip, DetailList, EmptyState, ErrorState, Input, PageLoader, Textarea } from '@/components/ui';
import { useApiMutation } from '@/hooks/useApiMutation';
import { formatCurrency, formatDate, formatTime, formatTurnaround, titleCase } from '@/lib/format';
import type { Appointment, LabTest, Prescription } from '@/types';
import { MedicineCombobox } from './MedicineCombobox';

const itemSchema = z.object({
  medicineId: z.number().int().positive('Select a medicine'),
  medicineName: z.string(),
  dose: z.string().trim().min(1, 'Required').max(60),
  frequency: z.string().trim().min(1, 'Required').max(60),
  duration: z.string().trim().min(1, 'Required').max(60),
  quantity: z.coerce.number<number>('Required').int('Whole number').min(1, 'Min 1').max(200, 'Max 200'),
});

const schema = z.object({
  diagnosis: z.string().trim().max(300, 'Diagnosis is too long'),
  notes: z.string().trim().max(2000, 'Advice is too long'),
  items: z.array(itemSchema).min(1, 'Add at least one medicine'),
  labTestIds: z.array(z.number()),
});

type FormValues = z.infer<typeof schema>;

const blankItem = { medicineId: 0, medicineName: '', dose: '1 tab', frequency: 'Twice daily', duration: '5 days', quantity: 10 };

type EditorProps = { appointment: Appointment; existing: Prescription | null; labTests: LabTest[] };

const Editor = ({ appointment, existing, labTests }: EditorProps) => {
  const navigate = useNavigate();
  const alreadyOrdered = new Set(existing?.labTests.map((test) => test.labTestId));
  const { register, control, handleSubmit, setValue, watch, formState } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      diagnosis: existing?.diagnosis ?? '',
      notes: existing?.notes ?? '',
      items: existing?.items.map(({ medicineId, medicineName, dose, frequency, duration, quantity }) => ({ medicineId, medicineName, dose, frequency, duration, quantity })) ?? [blankItem],
      labTestIds: [],
    },
  });
  const { fields, append, remove } = useFieldArray({ control, name: 'items' });
  const items = watch('items');
  const selectedTests = watch('labTestIds');
  const { errors } = formState;

  const save = useApiMutation(
    ({ items: rows, ...rest }: FormValues) => {
      const body = { ...rest, items: rows.map(({ medicineName: _name, ...row }) => row) };
      return existing ? prescriptionApi.update(existing.id, body) : prescriptionApi.create({ ...body, appointmentId: appointment.id });
    },
    { invalidate: [queryKeys.prescriptions, queryKeys.appointments, queryKeys.labBookings], onSuccess: (saved) => navigate(`/prescriptions?open=${saved.id}`) },
  );

  const toggleTest = (id: number) =>
    setValue('labTestIds', selectedTests.includes(id) ? selectedTests.filter((testId) => testId !== id) : [...selectedTests, id], { shouldDirty: true });

  return (
    <form onSubmit={handleSubmit((values) => save.mutate(values))} noValidate className="grid gap-6 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
      <div className="space-y-6">
        <Card>
          <CardHeader title={existing ? `Edit prescription ${existing.code}` : 'New prescription'} description={`Rx by ${appointment.doctor.name}, ${appointment.doctor.qualifications}`} />
          <CardBody className="space-y-5">
            <Input label="Diagnosis" placeholder="e.g. Viral fever" maxLength={300} error={errors.diagnosis?.message} {...register('diagnosis')} />

            <div>
              <div className="mb-2 flex items-center justify-between">
                <p className="text-sm font-medium text-slate-700">
                  Medicines<span className="ml-0.5 text-red-500">*</span>
                </p>
                <Button size="sm" variant="secondary" leftIcon={<Plus className="h-3.5 w-3.5" />} onClick={() => append(blankItem)} disabled={fields.length >= 20}>
                  Add medicine
                </Button>
              </div>
              {errors.items?.root?.message || errors.items?.message ? <p className="mb-2 text-xs font-medium text-red-600">{errors.items.root?.message ?? errors.items.message}</p> : null}
              <div className="space-y-3">
                {fields.map((field, index) => (
                  <div key={field.id} className="rounded-xl border border-slate-200 bg-slate-50/50 p-3">
                    <div className="flex items-start gap-2">
                      <div className="flex-1">
                        <MedicineCombobox
                          selectedName={items[index]?.medicineName ?? ''}
                          excludeIds={items.map((item) => item.medicineId).filter((id) => id !== items[index]?.medicineId)}
                          error={errors.items?.[index]?.medicineId?.message}
                          onSelect={(medicine) => {
                            setValue(`items.${index}.medicineId`, medicine.id, { shouldValidate: true, shouldDirty: true });
                            setValue(`items.${index}.medicineName`, medicine.name);
                          }}
                        />
                      </div>
                      <Button variant="ghost" size="icon" aria-label="Remove medicine" disabled={fields.length === 1} onClick={() => remove(index)} className="text-red-600 hover:bg-red-50 hover:text-red-700">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                      <Input label="Dose" placeholder="1 tab" error={errors.items?.[index]?.dose?.message} {...register(`items.${index}.dose`)} />
                      <Input label="Frequency" placeholder="Twice daily" error={errors.items?.[index]?.frequency?.message} {...register(`items.${index}.frequency`)} />
                      <Input label="Duration" placeholder="5 days" error={errors.items?.[index]?.duration?.message} {...register(`items.${index}.duration`)} />
                      <Input label="Quantity" type="number" min={1} max={200} error={errors.items?.[index]?.quantity?.message} {...register(`items.${index}.quantity`)} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <Textarea label="Advice" rows={4} maxLength={2000} placeholder="Drink warm water. Review after 3 days if fever persists." error={errors.notes?.message} {...register('notes')} />
          </CardBody>
        </Card>

        <Card>
          <CardHeader title="Order lab tests" description="Selected tests are booked for the patient when you save." />
          <CardBody>
            {labTests.length === 0 ? (
              <EmptyState icon={FlaskConical} title="No lab tests configured" className="py-6" />
            ) : (
              <div className="flex flex-wrap gap-2">
                {labTests.map((test) =>
                  alreadyOrdered.has(test.id) ? (
                    <Badge key={test.id} tone="green" className="px-3.5 py-1.5 text-sm">
                      {test.name} ordered
                    </Badge>
                  ) : (
                    <Chip key={test.id} active={selectedTests.includes(test.id)} onClick={() => toggleTest(test.id)}>
                      {test.name} &middot; {formatCurrency(test.price)} &middot; {formatTurnaround(test.turnaroundHours)}
                    </Chip>
                  ),
                )}
              </div>
            )}
          </CardBody>
        </Card>
      </div>

      <div className="space-y-6">
        <Card>
          <CardBody className="space-y-4">
            <div className="flex items-center gap-3">
              <Avatar name={appointment.patient.name} size="lg" />
              <div>
                <p className="font-semibold text-slate-900">{appointment.patient.name}</p>
                <p className="text-sm text-slate-500">
                  {[appointment.patient.age ? `${appointment.patient.age} yrs` : null, appointment.patient.gender ? titleCase(appointment.patient.gender) : null].filter(Boolean).join(' / ') || 'Age not provided'}
                </p>
              </div>
            </div>
            <DetailList
              columns={1}
              items={[
                ['Visit', `${formatDate(appointment.date)} at ${formatTime(appointment.time)} (${appointment.code})`],
                ['Reason', appointment.reason],
                ['Blood group', appointment.patient.bloodGroup],
              ]}
            />
            {appointment.patient.allergies && (
              <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm font-medium text-red-700">Allergies: {appointment.patient.allergies}</div>
            )}
          </CardBody>
        </Card>
        <Button type="submit" size="lg" fullWidth loading={save.isPending} leftIcon={<Save className="h-4 w-4" />}>
          {existing ? 'Update prescription' : 'Save prescription'}
        </Button>
        <p className="text-center text-xs text-slate-500">The prescription is linked to this visit and shared with the patient instantly.</p>
      </div>
    </form>
  );
};

const PrescriptionEditorPage = () => {
  const appointmentId = Number(useParams().appointmentId);
  const appointment = useQuery({ queryKey: [...queryKeys.appointments, appointmentId], queryFn: () => appointmentApi.get(appointmentId), enabled: Number.isInteger(appointmentId) });
  const prescriptionId = appointment.data?.prescriptionId ?? null;
  const prescription = useQuery({
    queryKey: [...queryKeys.prescriptions, prescriptionId],
    queryFn: () => prescriptionApi.get(prescriptionId as number),
    enabled: prescriptionId !== null,
  });
  const labTests = useQuery({ queryKey: [...queryKeys.labTests, 'all'], queryFn: () => labApi.tests({ limit: 100, status: 'active' }) });

  const error = appointment.error ?? prescription.error ?? labTests.error;
  const loading = appointment.isPending || labTests.isPending || (prescriptionId !== null && prescription.isPending);

  return (
    <>
      <Link to="/appointments" className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-800">
        <ArrowLeft className="h-4 w-4" />
        Back to appointments
      </Link>
      {error ? (
        <ErrorState error={error} onRetry={() => void appointment.refetch()} />
      ) : loading || !appointment.data || !labTests.data ? (
        <PageLoader />
      ) : appointment.data.status !== 'COMPLETED' ? (
        <Card>
          <EmptyState
            title="This visit is not completed yet"
            description="Mark the appointment as completed from the queue before writing a prescription."
            action={
              <Link to="/dashboard" className={buttonClass()}>
                Go to queue
              </Link>
            }
          />
        </Card>
      ) : (
        <Editor key={prescription.data?.updatedAt ?? 'new'} appointment={appointment.data} existing={prescription.data ?? null} labTests={labTests.data.items} />
      )}
    </>
  );
};

export default PrescriptionEditorPage;
