import { zodResolver } from '@hookform/resolvers/zod';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { Pencil, Plus, UserCheck, UserX } from 'lucide-react';
import { useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { z } from 'zod';
import { doctorApi, queryKeys } from '@/api';
import { PracticeFields, practiceFieldNames, practiceShape } from '@/components/shared/ProfileFields';
import { DEFAULT_TIMINGS, TimingsEditor, validateTimings } from '@/components/shared/TimingsEditor';
import { Avatar, Badge, Button, Card, ConfirmDialog, DataTable, Input, Modal, PageHeader, Rating, SearchInput, Select, Toolbar, type Column } from '@/components/ui';
import { useApiMutation } from '@/hooks/useApiMutation';
import { useListState } from '@/hooks/useListState';
import { PAGE_SIZE } from '@/lib/constants';
import { formatCurrency } from '@/lib/format';
import { applyServerErrors, emailField, nameField, passwordField, phoneField } from '@/lib/validation';
import type { ActiveFilter, Doctor, Timings } from '@/types';

const buildSchema = (isEdit: boolean) =>
  z.object({
    name: nameField,
    email: isEdit ? z.string() : emailField,
    password: isEdit ? z.string() : passwordField,
    phone: phoneField,
    ...practiceShape,
  });

type FormValues = z.infer<ReturnType<typeof buildSchema>>;
const fieldNames = ['name', 'email', 'password', 'phone', ...practiceFieldNames] as const;

const DoctorForm = ({ doctor, onDone }: { doctor: Doctor | null; onDone: () => void }) => {
  const [timings, setTimings] = useState<Timings>(doctor?.timings ?? DEFAULT_TIMINGS);
  const [timingsError, setTimingsError] = useState<string | null>(null);
  const form = useForm<FormValues>({
    resolver: zodResolver(buildSchema(Boolean(doctor))),
    defaultValues: {
      name: doctor?.name ?? '',
      email: doctor?.email ?? '',
      password: '',
      phone: doctor?.phone ?? '',
      specialization: doctor?.specialization ?? '',
      qualifications: doctor?.qualifications ?? '',
      experienceYears: doctor?.experienceYears ?? 0,
      consultationFee: doctor?.consultationFee ?? 500,
      bio: doctor?.bio ?? '',
    },
  });
  const { register, handleSubmit, setError, formState } = form;
  const { errors } = formState;

  const save = useApiMutation(
    ({ email, password, ...values }: FormValues) => (doctor ? doctorApi.update(doctor.id, { ...values, timings }) : doctorApi.create({ ...values, email, password, timings })),
    {
      invalidate: [queryKeys.doctors, queryKeys.specializations],
      onSuccess: onDone,
      onError: (error) => applyServerErrors(error, setError, fieldNames),
    },
  );

  const submit = handleSubmit((values) => {
    const problem = validateTimings(timings);
    setTimingsError(problem);
    if (!problem) save.mutate(values);
  });

  return (
    <FormProvider {...form}>
      <form onSubmit={submit} noValidate className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="Full name" required placeholder="Dr. Anita Rao" error={errors.name?.message} {...register('name')} />
          <Input label="Mobile number" required inputMode="numeric" maxLength={10} error={errors.phone?.message} {...register('phone')} />
          <Input label="Email" required type="email" disabled={Boolean(doctor)} hint={doctor ? 'Login email cannot be changed' : undefined} error={errors.email?.message} {...register('email')} />
          {!doctor && <Input label="Temporary password" required type="password" autoComplete="new-password" error={errors.password?.message} {...register('password')} />}
        </div>
        <PracticeFields />
        <div>
          <p className="mb-2 text-sm font-medium text-slate-700">Consultation timings</p>
          <TimingsEditor value={timings} onChange={setTimings} error={timingsError} />
        </div>
        <div className="flex justify-end gap-2 border-t border-slate-100 pt-4">
          <Button variant="outline" onClick={onDone}>
            Cancel
          </Button>
          <Button type="submit" loading={save.isPending}>
            {doctor ? 'Save changes' : 'Add doctor'}
          </Button>
        </div>
      </form>
    </FormProvider>
  );
};

const ManageDoctorsPage = () => {
  const list = useListState<{ specialization: string; status: ActiveFilter }>({ specialization: '', status: 'all' });
  const [editing, setEditing] = useState<Doctor | 'new' | null>(null);
  const [toggling, setToggling] = useState<Doctor | null>(null);

  const specializations = useQuery({ queryKey: queryKeys.specializations, queryFn: doctorApi.specializations, staleTime: 5 * 60_000 });
  const query = useQuery({
    queryKey: [...queryKeys.doctors, 'manage', list.params],
    queryFn: () => doctorApi.list({ ...list.params, limit: PAGE_SIZE, sort: 'name' }),
    placeholderData: keepPreviousData,
  });
  const setStatus = useApiMutation(({ id, isActive }: { id: number; isActive: boolean }) => doctorApi.setStatus(id, isActive), {
    invalidate: [queryKeys.doctors, queryKeys.appointments],
    onSuccess: () => setToggling(null),
  });

  const columns: Column<Doctor>[] = [
    {
      key: 'doctor',
      header: 'Doctor',
      cell: (row) => (
        <div className="flex items-center gap-3">
          <Avatar name={row.name} size="sm" />
          <div className="min-w-0">
            <p className="truncate font-semibold text-slate-900">{row.name}</p>
            <p className="truncate text-xs text-slate-500">{row.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'specialization',
      header: 'Specialization',
      cell: (row) => (
        <div>
          <p className="text-slate-800">{row.specialization}</p>
          <p className="text-xs text-slate-500">{row.experienceYears} yrs experience</p>
        </div>
      ),
    },
    { key: 'fee', header: 'Fee', align: 'right', hideBelow: 'sm', cell: (row) => formatCurrency(row.consultationFee) },
    { key: 'rating', header: 'Rating', hideBelow: 'md', cell: (row) => <Rating value={row.rating} count={row.ratingCount} /> },
    { key: 'status', header: 'Status', cell: (row) => <Badge tone={row.isActive ? 'green' : 'slate'} dot>{row.isActive ? 'Active' : 'Inactive'}</Badge> },
    {
      key: 'actions',
      header: 'Actions',
      align: 'right',
      cell: (row) => (
        <div className="flex justify-end gap-1">
          <Button size="icon" variant="ghost" aria-label={`Edit ${row.name}`} onClick={() => setEditing(row)}>
            <Pencil className="h-4 w-4" />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            aria-label={row.isActive ? `Deactivate ${row.name}` : `Activate ${row.name}`}
            className={row.isActive ? 'text-red-600 hover:bg-red-50 hover:text-red-700' : 'text-emerald-600 hover:bg-emerald-50 hover:text-emerald-700'}
            onClick={() => setToggling(row)}
          >
            {row.isActive ? <UserX className="h-4 w-4" /> : <UserCheck className="h-4 w-4" />}
          </Button>
        </div>
      ),
    },
  ];

  return (
    <>
      <PageHeader
        title="Manage Doctors"
        description="Add doctors, update their practice details and timings, or deactivate accounts."
        actions={
          <Button leftIcon={<Plus className="h-4 w-4" />} onClick={() => setEditing('new')}>
            Add doctor
          </Button>
        }
      />
      <Card>
        <Toolbar>
          <SearchInput value={list.search} onChange={list.setSearch} placeholder="Search name, specialization or symptom" />
          <Select aria-label="Filter by specialization" value={list.filters.specialization} onChange={(event) => list.setFilter('specialization', event.target.value)} wrapperClassName="w-full sm:ml-auto sm:w-52">
            <option value="">All specializations</option>
            {specializations.data?.map((specialization) => (
              <option key={specialization.id} value={specialization.name}>
                {specialization.name}
              </option>
            ))}
          </Select>
          <Select aria-label="Filter by status" value={list.filters.status} onChange={(event) => list.setFilter('status', event.target.value as ActiveFilter)} wrapperClassName="w-full sm:w-36">
            <option value="all">All statuses</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </Select>
        </Toolbar>
        <DataTable
          columns={columns}
          rows={query.data?.items}
          rowKey={(row) => row.id}
          isLoading={query.isPending}
          isRefreshing={query.isPlaceholderData}
          error={query.error}
          onRetry={() => void query.refetch()}
          meta={query.data?.meta}
          onPageChange={list.setPage}
          empty={{ title: 'No doctors match these filters', action: <Button variant="secondary" onClick={list.reset}>Clear filters</Button> }}
        />
      </Card>

      <Modal open={editing !== null} onClose={() => setEditing(null)} title={editing === 'new' ? 'Add doctor' : 'Edit doctor'} size="xl">
        {editing !== null && <DoctorForm doctor={editing === 'new' ? null : editing} onDone={() => setEditing(null)} />}
      </Modal>

      <ConfirmDialog
        open={Boolean(toggling)}
        onClose={() => setToggling(null)}
        onConfirm={() => toggling && setStatus.mutate({ id: toggling.id, isActive: !toggling.isActive })}
        title={toggling?.isActive ? 'Deactivate this doctor?' : 'Reactivate this doctor?'}
        description={
          toggling
            ? toggling.isActive
              ? `${toggling.name} will be signed out and hidden from search. Their upcoming confirmed appointments will be cancelled and patients notified. Past visits and prescriptions are kept.`
              : `${toggling.name} will be able to sign in and accept bookings again.`
            : ''
        }
        confirmLabel={toggling?.isActive ? 'Deactivate' : 'Reactivate'}
        tone={toggling?.isActive ? 'danger' : 'primary'}
        loading={setStatus.isPending}
      />
    </>
  );
};

export default ManageDoctorsPage;
