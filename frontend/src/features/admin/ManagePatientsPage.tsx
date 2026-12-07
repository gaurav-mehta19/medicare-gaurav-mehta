import { zodResolver } from '@hookform/resolvers/zod';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { Pencil, Plus, UserCheck, UserX } from 'lucide-react';
import { useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { z } from 'zod';
import { patientApi, queryKeys } from '@/api';
import { healthDefaults, healthFieldNames, HealthFields, healthShape } from '@/components/shared/ProfileFields';
import { Avatar, Badge, Button, Card, ConfirmDialog, DataTable, Input, Modal, PageHeader, SearchInput, Select, Toolbar, type Column } from '@/components/ui';
import { useApiMutation } from '@/hooks/useApiMutation';
import { useListState } from '@/hooks/useListState';
import { PAGE_SIZE } from '@/lib/constants';
import { formatDate, titleCase } from '@/lib/format';
import { applyServerErrors, emailField, nameField, passwordField, phoneField } from '@/lib/validation';
import type { ActiveFilter, Patient } from '@/types';

const buildSchema = (isEdit: boolean) =>
  z.object({
    name: nameField,
    email: isEdit ? z.string() : emailField,
    password: isEdit ? z.string() : passwordField,
    phone: phoneField,
    ...healthShape,
  });

type FormValues = z.infer<ReturnType<typeof buildSchema>>;
const fieldNames = ['name', 'email', 'password', 'phone', ...healthFieldNames] as const;

const PatientForm = ({ patient, onDone }: { patient: Patient | null; onDone: () => void }) => {
  const form = useForm<FormValues>({
    resolver: zodResolver(buildSchema(Boolean(patient))),
    defaultValues: { name: patient?.name ?? '', email: patient?.email ?? '', password: '', phone: patient?.phone ?? '', ...healthDefaults(patient) },
  });
  const { register, handleSubmit, setError, formState } = form;
  const { errors } = formState;

  const save = useApiMutation(({ email, password, ...values }: FormValues) => (patient ? patientApi.update(patient.id, values) : patientApi.create({ ...values, email, password })), {
    invalidate: [queryKeys.patients],
    onSuccess: onDone,
    onError: (error) => applyServerErrors(error, setError, fieldNames),
  });

  return (
    <FormProvider {...form}>
      <form onSubmit={handleSubmit((values) => save.mutate(values))} noValidate className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="Full name" required placeholder="Priya Sharma" error={errors.name?.message} {...register('name')} />
          <Input label="Mobile number" required inputMode="numeric" maxLength={10} error={errors.phone?.message} {...register('phone')} />
          <Input label="Email" required type="email" disabled={Boolean(patient)} hint={patient ? 'Login email cannot be changed' : undefined} error={errors.email?.message} {...register('email')} />
          {!patient && <Input label="Temporary password" required type="password" autoComplete="new-password" error={errors.password?.message} {...register('password')} />}
        </div>
        <HealthFields />
        <div className="flex justify-end gap-2 border-t border-slate-100 pt-4">
          <Button variant="outline" onClick={onDone}>
            Cancel
          </Button>
          <Button type="submit" loading={save.isPending}>
            {patient ? 'Save changes' : 'Add patient'}
          </Button>
        </div>
      </form>
    </FormProvider>
  );
};

const ManagePatientsPage = () => {
  const list = useListState<{ status: ActiveFilter }>({ status: 'all' });
  const [editing, setEditing] = useState<Patient | 'new' | null>(null);
  const [toggling, setToggling] = useState<Patient | null>(null);

  const query = useQuery({
    queryKey: [...queryKeys.patients, 'manage', list.params],
    queryFn: () => patientApi.list({ ...list.params, limit: PAGE_SIZE }),
    placeholderData: keepPreviousData,
  });
  const setStatus = useApiMutation(({ id, isActive }: { id: number; isActive: boolean }) => patientApi.setStatus(id, isActive), {
    invalidate: [queryKeys.patients, queryKeys.appointments],
    onSuccess: () => setToggling(null),
  });

  const columns: Column<Patient>[] = [
    {
      key: 'patient',
      header: 'Patient',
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
    { key: 'phone', header: 'Phone', hideBelow: 'sm', cell: (row) => row.phone ?? 'Not provided' },
    {
      key: 'profile',
      header: 'Age / Gender',
      hideBelow: 'md',
      cell: (row) => [row.age != null ? `${row.age} yrs` : null, row.gender ? titleCase(row.gender) : null, row.bloodGroup].filter(Boolean).join(' / ') || 'Not provided',
    },
    {
      key: 'activity',
      header: 'Activity',
      hideBelow: 'lg',
      cell: (row) => (
        <div className="flex flex-wrap gap-1">
          <Badge tone="blue">{row.stats.appointments} visits</Badge>
          <Badge tone="brand">{row.stats.prescriptions} Rx</Badge>
          <Badge tone="violet">{row.stats.orders} orders</Badge>
        </div>
      ),
    },
    { key: 'joined', header: 'Joined', hideBelow: 'lg', cell: (row) => formatDate(row.joinedAt) },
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
        title="Manage Patients"
        description="Register walk-in patients, update their details or deactivate accounts."
        actions={
          <Button leftIcon={<Plus className="h-4 w-4" />} onClick={() => setEditing('new')}>
            Add patient
          </Button>
        }
      />
      <Card>
        <Toolbar>
          <SearchInput value={list.search} onChange={list.setSearch} placeholder="Search name, email or phone" />
          <Select aria-label="Filter by status" value={list.filters.status} onChange={(event) => list.setFilter('status', event.target.value as ActiveFilter)} wrapperClassName="w-full sm:ml-auto sm:w-36">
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
          empty={{ title: 'No patients match these filters', action: <Button variant="secondary" onClick={list.reset}>Clear filters</Button> }}
        />
      </Card>

      <Modal open={editing !== null} onClose={() => setEditing(null)} title={editing === 'new' ? 'Add patient' : 'Edit patient'} size="lg">
        {editing !== null && <PatientForm patient={editing === 'new' ? null : editing} onDone={() => setEditing(null)} />}
      </Modal>

      <ConfirmDialog
        open={Boolean(toggling)}
        onClose={() => setToggling(null)}
        onConfirm={() => toggling && setStatus.mutate({ id: toggling.id, isActive: !toggling.isActive })}
        title={toggling?.isActive ? 'Deactivate this patient?' : 'Reactivate this patient?'}
        description={
          toggling
            ? toggling.isActive
              ? `${toggling.name} will be signed out and their upcoming appointments cancelled. Medical history, prescriptions and orders are kept.`
              : `${toggling.name} will be able to sign in and book appointments again.`
            : ''
        }
        confirmLabel={toggling?.isActive ? 'Deactivate' : 'Reactivate'}
        tone={toggling?.isActive ? 'danger' : 'primary'}
        loading={setStatus.isPending}
      />
    </>
  );
};

export default ManagePatientsPage;
