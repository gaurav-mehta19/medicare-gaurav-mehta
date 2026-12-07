import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { CalendarPlus, Check, ClipboardPlus, Eye, FileText, Star, UserX } from 'lucide-react';
import { Link, useNavigate } from 'react-router';
import { appointmentApi, queryKeys, type AppointmentFilters } from '@/api';
import { Avatar, Button, buttonClass, Card, DataTable, Input, PageHeader, SearchInput, Select, StatusBadge, Tabs, Toolbar, type Column } from '@/components/ui';
import { useCurrentUser } from '@/context/AuthContext';
import { useListState } from '@/hooks/useListState';
import { APPOINTMENT_STATUS, PAGE_SIZE } from '@/lib/constants';
import { formatDate, formatTime, toIsoDate } from '@/lib/format';
import type { Appointment, AppointmentStatus } from '@/types';
import { useAppointmentActions } from './useAppointmentActions';

type Filters = { scope: NonNullable<AppointmentFilters['scope']>; status: AppointmentStatus | ''; date: string };

const initialFilters: Filters = { scope: 'upcoming', status: '', date: '' };

const AppointmentsPage = () => {
  const user = useCurrentUser();
  const navigate = useNavigate();
  const list = useListState(initialFilters);
  const actions = useAppointmentActions();
  const today = toIsoDate(new Date());
  const isPatient = user.role === 'PATIENT';
  const isDoctor = user.role === 'DOCTOR';
  const canManageBooking = user.role !== 'DOCTOR';
  const canRunClinic = user.role !== 'PATIENT';

  const query = useQuery({
    queryKey: [...queryKeys.appointments, 'list', list.params],
    queryFn: () => appointmentApi.list({ ...list.params, limit: PAGE_SIZE }),
    placeholderData: keepPreviousData,
  });

  const person = (name: string, caption: string) => (
    <div className="flex items-center gap-3">
      <Avatar name={name} size="sm" />
      <div className="min-w-0">
        <p className="truncate font-semibold text-slate-900">{name}</p>
        <p className="truncate text-xs text-slate-500">{caption}</p>
      </div>
    </div>
  );

  const columns: Column<Appointment>[] = [
    {
      key: 'when',
      header: 'Date & time',
      cell: (row) => (
        <div>
          <p className="font-semibold text-slate-900">{formatDate(row.date, 'EEE, dd MMM yyyy')}</p>
          <p className="text-xs text-slate-500">{formatTime(row.time)} &middot; {row.code}</p>
        </div>
      ),
    },
    ...(isDoctor ? [] : [{ key: 'doctor', header: 'Doctor', cell: (row: Appointment) => person(row.doctor.name, row.doctor.specialization) }]),
    ...(isPatient ? [] : [{ key: 'patient', header: 'Patient', cell: (row: Appointment) => person(row.patient.name, row.patient.phone ?? row.patient.email) }]),
    { key: 'reason', header: 'Reason', hideBelow: 'lg', className: 'max-w-56 truncate', cell: (row) => row.reason },
    { key: 'status', header: 'Status', cell: (row) => <StatusBadge status={row.status} map={APPOINTMENT_STATUS} /> },
    {
      key: 'actions',
      header: 'Actions',
      align: 'right',
      cell: (row) => {
        const isConfirmed = row.status === 'CONFIRMED';
        const isCompleted = row.status === 'COMPLETED';
        return (
          <div className="flex justify-end gap-1.5" onClick={(event) => event.stopPropagation()}>
            {canRunClinic && isConfirmed && row.date <= today && (
              <>
                <Button size="sm" leftIcon={<Check className="h-3.5 w-3.5" />} onClick={() => actions.open('complete', row)}>
                  Complete
                </Button>
                <Button size="sm" variant="outline" leftIcon={<UserX className="h-3.5 w-3.5" />} onClick={() => actions.open('no-show', row)}>
                  No-show
                </Button>
              </>
            )}
            {canRunClinic && isCompleted && (
              <Link to={`/appointments/${row.id}/prescription`} className={buttonClass({ size: 'sm', variant: row.prescriptionId ? 'outline' : 'primary' })}>
                <ClipboardPlus className="h-3.5 w-3.5" />
                {row.prescriptionId ? 'Edit Rx' : 'Write Rx'}
              </Link>
            )}
            {canManageBooking && isConfirmed && (
              <>
                <Button size="sm" variant="outline" onClick={() => actions.open('reschedule', row)}>
                  Reschedule
                </Button>
                <Button size="sm" variant="ghost" className="text-red-600 hover:bg-red-50 hover:text-red-700" onClick={() => actions.open('cancel', row)}>
                  Cancel
                </Button>
              </>
            )}
            {isPatient && row.prescriptionId && (
              <Button size="sm" variant="secondary" leftIcon={<FileText className="h-3.5 w-3.5" />} onClick={() => navigate(`/prescriptions?open=${row.prescriptionId}`)}>
                View Rx
              </Button>
            )}
            {isPatient && isCompleted && !row.review && (
              <Button size="sm" variant="outline" leftIcon={<Star className="h-3.5 w-3.5" />} onClick={() => actions.open('review', row)}>
                Rate
              </Button>
            )}
            <Button size="icon" variant="ghost" aria-label="View details" onClick={() => actions.open('detail', row)}>
              <Eye className="h-4 w-4" />
            </Button>
          </div>
        );
      },
    },
  ];

  return (
    <>
      <PageHeader
        title={isPatient ? 'My Appointments' : 'Appointments'}
        description={isPatient ? 'Track upcoming visits, reschedule or cancel, and revisit past consultations.' : isDoctor ? 'Every appointment booked with you.' : 'Every appointment across the hospital.'}
        actions={
          canManageBooking && (
            <Link to="/doctors" className={buttonClass()}>
              <CalendarPlus className="h-4 w-4" />
              Book appointment
            </Link>
          )
        }
      />
      <Card>
        <Toolbar>
          <Tabs
            value={list.filters.scope}
            onChange={(scope) => list.setFilter('scope', scope)}
            options={[
              { value: 'upcoming', label: 'Upcoming' },
              { value: 'past', label: 'Past' },
              { value: 'all', label: 'All' },
            ]}
          />
          <SearchInput value={list.search} onChange={list.setSearch} placeholder={isPatient ? 'Search doctor or reason' : 'Search patient, doctor or reason'} className="sm:ml-auto" />
          <Select aria-label="Filter by status" value={list.filters.status} onChange={(event) => list.setFilter('status', event.target.value as Filters['status'])} wrapperClassName="w-full sm:w-40">
            <option value="">All statuses</option>
            {Object.entries(APPOINTMENT_STATUS).map(([value, { label }]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </Select>
          {!isPatient && <Input aria-label="Filter by date" type="date" value={list.filters.date} onChange={(event) => list.setFilter('date', event.target.value)} wrapperClassName="w-full sm:w-44" />}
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
          onRowClick={(row) => actions.open('detail', row)}
          empty={{
            title: list.filters.scope === 'upcoming' ? 'No upcoming appointments' : 'No appointments found',
            description: canManageBooking ? 'Find a doctor and book a slot in three clicks.' : 'Try a different filter or date.',
            action: canManageBooking && (
              <Link to="/doctors" className={buttonClass({ variant: 'secondary' })}>
                Find a doctor
              </Link>
            ),
          }}
        />
      </Card>
      {actions.dialogs}
    </>
  );
};

export default AppointmentsPage;
