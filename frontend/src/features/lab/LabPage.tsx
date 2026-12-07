import { zodResolver } from '@hookform/resolvers/zod';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { Check, Clock, Download, FlaskConical, Pencil, Plus, SearchX } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useSearchParams } from 'react-router';
import { z } from 'zod';
import { labApi, queryKeys } from '@/api';
import { Badge, Button, Card, DataTable, DetailList, EmptyState, ErrorState, Input, Modal, PageHeader, Pagination, SearchInput, Select, SkeletonCards, StatusBadge, Tabs, Textarea, Toolbar, type Column } from '@/components/ui';
import { useCurrentUser } from '@/context/AuthContext';
import { useApiMutation } from '@/hooks/useApiMutation';
import { useDownload } from '@/hooks/useDownload';
import { useListState } from '@/hooks/useListState';
import { cn } from '@/lib/cn';
import { LAB_FLOW, LAB_STATUS, PAGE_SIZE } from '@/lib/constants';
import { formatCurrency, formatDate, formatTurnaround, toIsoDate } from '@/lib/format';
import { applyServerErrors, errorMessage, moneyField } from '@/lib/validation';
import type { ActiveFilter, LabBooking, LabBookingStatus, LabTest } from '@/types';

const MAX_REPORT_BYTES = 5 * 1024 * 1024;

const ProgressTrack = ({ status }: { status: LabBookingStatus }) => {
  const reached = LAB_FLOW.indexOf(status);
  return (
    <ol className="flex items-center">
      {LAB_FLOW.map((step, index) => (
        <li key={step} className="flex flex-1 items-center last:flex-none">
          <div className="flex flex-col items-center gap-1.5">
            <span className={cn('flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold', index <= reached ? 'bg-brand-700 text-white' : 'bg-slate-200 text-slate-500')}>
              {index <= reached ? <Check className="h-4 w-4" /> : index + 1}
            </span>
            <span className={cn('text-xs font-medium whitespace-nowrap', index <= reached ? 'text-slate-900' : 'text-slate-400')}>{LAB_STATUS[step].label}</span>
          </div>
          {index < LAB_FLOW.length - 1 && <span className={cn('mx-2 mb-5 h-0.5 flex-1 rounded', index < reached ? 'bg-brand-600' : 'bg-slate-200')} aria-hidden />}
        </li>
      ))}
    </ol>
  );
};

const BookTestDialog = ({ test, onClose, onBooked }: { test: LabTest | null; onClose: () => void; onBooked: () => void }) => {
  const today = toIsoDate(new Date());
  const [date, setDate] = useState(today);
  const [error, setError] = useState<string | null>(null);
  const book = useApiMutation(labApi.book, {
    invalidate: [queryKeys.labBookings],
    silentError: true,
    onSuccess: onBooked,
    onError: (failure) => setError(errorMessage(failure)),
  });

  return (
    <Modal
      open={Boolean(test)}
      onClose={onClose}
      title="Book lab test"
      description={test?.name}
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button
            loading={book.isPending}
            onClick={() => {
              setError(null);
              if (!date) return setError('Pick a date for sample collection');
              if (test) book.mutate({ labTestId: test.id, bookingDate: date });
            }}
          >
            Confirm booking
          </Button>
        </>
      }
    >
      {test && (
        <div className="space-y-4">
          <DetailList
            items={[
              ['Price', formatCurrency(test.price)],
              ['Report in', formatTurnaround(test.turnaroundHours)],
            ]}
          />
          <p className="text-sm text-slate-600">{test.description}</p>
          <Input label="Sample collection date" required type="date" min={today} value={date} onChange={(event) => setDate(event.target.value)} error={error ?? undefined} />
        </div>
      )}
    </Modal>
  );
};

const AdvanceDialog = ({ booking, onClose }: { booking: LabBooking | null; onClose: () => void }) => {
  const [summary, setSummary] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const next = booking ? LAB_FLOW[LAB_FLOW.indexOf(booking.status) + 1] : undefined;
  const advance = useApiMutation(
    (target: 'SAMPLE_COLLECTED' | 'REPORT_READY') => labApi.advance((booking as LabBooking).id, target, target === 'REPORT_READY' ? summary.trim() : undefined, target === 'REPORT_READY' ? file : null),
    {
      invalidate: [queryKeys.labBookings, queryKeys.prescriptions],
      silentError: true,
      onSuccess: onClose,
      onError: (failure) => setError(errorMessage(failure)),
    },
  );

  const chooseFile = (selected: File | null) => {
    setError(null);
    if (selected && selected.type !== 'application/pdf') return setError('Only PDF reports can be uploaded');
    if (selected && selected.size > MAX_REPORT_BYTES) return setError('The report must be smaller than 5 MB');
    setFile(selected);
  };

  return (
    <Modal
      open={Boolean(booking && next)}
      onClose={onClose}
      title={next === 'REPORT_READY' ? 'Publish lab report' : 'Mark sample collected'}
      description={booking ? `${booking.code} · ${booking.test.name} for ${booking.patient.name}` : undefined}
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button
            loading={advance.isPending}
            onClick={() => {
              setError(null);
              if (next === 'REPORT_READY' && summary.trim().length < 3 && !file) return setError('Add a result summary or upload the PDF report');
              if (next && next !== 'BOOKED') advance.mutate(next);
            }}
          >
            {next === 'REPORT_READY' ? 'Publish report' : 'Confirm collection'}
          </Button>
        </>
      }
    >
      {booking && (
        <div className="space-y-5">
          <ProgressTrack status={booking.status} />
          {next === 'REPORT_READY' ? (
            <>
              <Textarea label="Result summary" rows={4} maxLength={2000} placeholder="Haemoglobin 13.2 g/dL, all values within normal range." value={summary} onChange={(event) => setSummary(event.target.value)} />
              <Input label="Report PDF (optional)" type="file" accept="application/pdf" onChange={(event) => chooseFile(event.target.files?.[0] ?? null)} hint="PDF up to 5 MB. If skipped, a report is generated from the summary." />
            </>
          ) : (
            <p className="text-sm text-slate-600">Confirm that the sample for this booking has been collected. The patient is notified immediately.</p>
          )}
          {error && (
            <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm font-medium text-red-700">
              {error}
            </p>
          )}
        </div>
      )}
    </Modal>
  );
};

const BookingDetail = ({ booking, onClose }: { booking: LabBooking | null; onClose: () => void }) => {
  const { download, isDownloading } = useDownload();
  return (
    <Modal open={Boolean(booking)} onClose={onClose} title={booking ? `Lab booking ${booking.code}` : ''} description={booking?.test.name} size="lg">
      {booking && (
        <div className="space-y-5">
          <ProgressTrack status={booking.status} />
          <DetailList
            columns={3}
            items={[
              ['Patient', booking.patient.name],
              ['Collection date', formatDate(booking.bookingDate)],
              ['Price', formatCurrency(booking.price)],
              ['Ordered by', booking.orderedBy?.name ?? 'Self booked'],
              ['Report in', formatTurnaround(booking.test.turnaroundHours)],
              ['Last updated', formatDate(booking.updatedAt)],
            ]}
          />
          {booking.resultSummary && (
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs font-medium tracking-wide text-slate-500 uppercase">Result summary</p>
              <p className="mt-1 text-sm leading-relaxed whitespace-pre-line text-slate-800">{booking.resultSummary}</p>
            </div>
          )}
          {booking.status === 'REPORT_READY' ? (
            <div className="flex justify-end border-t border-slate-100 pt-4">
              <Button leftIcon={<Download className="h-4 w-4" />} loading={isDownloading('report')} onClick={() => download('report', () => labApi.downloadReport(booking.id, booking.code))}>
                Download report
              </Button>
            </div>
          ) : (
            <p className="flex items-center gap-2 text-sm text-slate-500">
              <Clock className="h-4 w-4" />
              The report can be downloaded once the lab marks it ready.
            </p>
          )}
        </div>
      )}
    </Modal>
  );
};

const Bookings = () => {
  const user = useCurrentUser();
  const isAdmin = user.role === 'ADMIN';
  const isPatient = user.role === 'PATIENT';
  const list = useListState<{ status: LabBookingStatus | '' }>({ status: '' });
  const [selected, setSelected] = useState<LabBooking | null>(null);
  const [advancing, setAdvancing] = useState<LabBooking | null>(null);
  const { download, isDownloading } = useDownload();

  const query = useQuery({
    queryKey: [...queryKeys.labBookings, 'list', list.params],
    queryFn: () => labApi.bookings({ ...list.params, limit: PAGE_SIZE }),
    placeholderData: keepPreviousData,
    refetchInterval: 30_000,
  });

  const columns: Column<LabBooking>[] = [
    {
      key: 'test',
      header: 'Test',
      cell: (row) => (
        <div>
          <p className="font-semibold text-slate-900">{row.test.name}</p>
          <p className="text-xs text-slate-500">{row.code}</p>
        </div>
      ),
    },
    ...(isPatient ? [] : [{ key: 'patient', header: 'Patient', cell: (row: LabBooking) => row.patient.name }]),
    { key: 'date', header: 'Collection date', hideBelow: 'sm', cell: (row) => formatDate(row.bookingDate) },
    { key: 'orderedBy', header: 'Ordered by', hideBelow: 'md', cell: (row) => row.orderedBy?.name ?? 'Self booked' },
    { key: 'status', header: 'Status', cell: (row) => <StatusBadge status={row.status} map={LAB_STATUS} /> },
    {
      key: 'actions',
      header: 'Actions',
      align: 'right',
      cell: (row) => (
        <div className="flex justify-end gap-1.5" onClick={(event) => event.stopPropagation()}>
          {row.status === 'REPORT_READY' && (
            <Button size="sm" variant="secondary" leftIcon={<Download className="h-3.5 w-3.5" />} loading={isDownloading(String(row.id))} onClick={() => download(String(row.id), () => labApi.downloadReport(row.id, row.code))}>
              Report
            </Button>
          )}
          {isAdmin && row.status !== 'REPORT_READY' && (
            <Button size="sm" onClick={() => setAdvancing(row)}>
              {row.status === 'BOOKED' ? 'Collect sample' : 'Publish report'}
            </Button>
          )}
        </div>
      ),
    },
  ];

  return (
    <>
      <Card>
        <Toolbar>
          <Tabs
            value={list.filters.status}
            onChange={(status) => list.setFilter('status', status)}
            options={[{ value: '', label: 'All' }, ...LAB_FLOW.map((status) => ({ value: status, label: LAB_STATUS[status].label }))]}
          />
          <SearchInput value={list.search} onChange={list.setSearch} placeholder={isPatient ? 'Search test or booking ID' : 'Search test, patient or booking ID'} className="sm:ml-auto" />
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
          onRowClick={setSelected}
          empty={{
            title: 'No lab bookings found',
            description: isPatient ? 'Tests you book or that your doctor orders will appear here.' : user.role === 'DOCTOR' ? 'Lab tests you order from a prescription will appear here.' : 'Bookings will appear here as patients and doctors create them.',
          }}
        />
      </Card>
      <BookingDetail booking={selected} onClose={() => setSelected(null)} />
      <AdvanceDialog key={advancing?.id ?? 'none'} booking={advancing} onClose={() => setAdvancing(null)} />
    </>
  );
};

const TestCatalogue = ({ onBooked }: { onBooked: () => void }) => {
  const list = useListState({});
  const [booking, setBooking] = useState<LabTest | null>(null);
  const tests = useQuery({
    queryKey: [...queryKeys.labTests, 'catalogue', list.params],
    queryFn: () => labApi.tests({ ...list.params, limit: 12, status: 'active' }),
    placeholderData: keepPreviousData,
  });

  return (
    <>
      <Card className="mb-6 p-4 sm:p-5">
        <SearchInput value={list.search} onChange={list.setSearch} placeholder="Search lab tests (e.g. thyroid, blood)" className="sm:max-w-md" />
      </Card>
      {tests.isError && <ErrorState error={tests.error} onRetry={() => void tests.refetch()} />}
      {tests.data?.items.length === 0 && (
        <Card>
          <EmptyState icon={SearchX} title="No lab tests found" description="Try a different search term." />
        </Card>
      )}
      <div className={cn('grid gap-4 sm:grid-cols-2 xl:grid-cols-3', tests.isPlaceholderData && 'opacity-60 transition-opacity')}>
        {tests.isPending && <SkeletonCards count={6} className="h-48" />}
        {tests.data?.items.map((test) => (
          <Card key={test.id} className="flex flex-col p-5">
            <div className="flex items-start justify-between gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                <FlaskConical className="h-5 w-5" />
              </span>
              <Badge tone="blue">Report in {formatTurnaround(test.turnaroundHours)}</Badge>
            </div>
            <h3 className="mt-3 font-semibold text-slate-900">{test.name}</h3>
            <p className="mt-1 line-clamp-2 flex-1 text-sm text-slate-500">{test.description}</p>
            <div className="mt-4 flex items-center justify-between">
              <p className="text-lg font-bold text-slate-900">{formatCurrency(test.price)}</p>
              <Button size="sm" onClick={() => setBooking(test)}>
                Book test
              </Button>
            </div>
          </Card>
        ))}
      </div>
      {tests.data && <Pagination meta={tests.data.meta} onPageChange={list.setPage} className="mt-6" />}
      <BookTestDialog
        key={booking?.id ?? 'none'}
        test={booking}
        onClose={() => setBooking(null)}
        onBooked={() => {
          setBooking(null);
          onBooked();
        }}
      />
    </>
  );
};

const testSchema = z.object({
  name: z.string().trim().min(2, 'Test name is required').max(120),
  description: z.string().trim().max(1000, 'Description is too long'),
  price: moneyField,
  turnaroundHours: z.coerce.number<number>('Turnaround is required').int('Use whole hours').min(1, 'At least 1 hour').max(720, 'At most 30 days'),
});

type TestValues = z.infer<typeof testSchema>;
const testFieldNames = ['name', 'description', 'price', 'turnaroundHours'] as const;

const TestForm = ({ test, onDone }: { test: LabTest | null; onDone: () => void }) => {
  const { register, handleSubmit, setError, formState } = useForm<TestValues>({
    resolver: zodResolver(testSchema),
    defaultValues: { name: test?.name ?? '', description: test?.description ?? '', price: test?.price ?? 0, turnaroundHours: test?.turnaroundHours ?? 24 },
  });
  const { errors } = formState;
  const save = useApiMutation((values: TestValues) => (test ? labApi.updateTest(test.id, values) : labApi.createTest(values)), {
    invalidate: [queryKeys.labTests],
    onSuccess: onDone,
    onError: (error) => applyServerErrors(error, setError, testFieldNames),
  });

  return (
    <form onSubmit={handleSubmit((values) => save.mutate(values))} noValidate className="space-y-4">
      <Input label="Test name" required placeholder="Complete Blood Count" error={errors.name?.message} {...register('name')} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Input label="Price (₹)" required type="number" min={0} step="1" error={errors.price?.message} {...register('price')} />
        <Input label="Turnaround (hours)" required type="number" min={1} max={720} error={errors.turnaroundHours?.message} {...register('turnaroundHours')} />
      </div>
      <Textarea label="Description" rows={3} maxLength={1000} error={errors.description?.message} {...register('description')} />
      <div className="flex justify-end gap-2 pt-2">
        <Button variant="outline" onClick={onDone}>
          Cancel
        </Button>
        <Button type="submit" loading={save.isPending}>
          {test ? 'Save changes' : 'Add test'}
        </Button>
      </div>
    </form>
  );
};

const TestManager = () => {
  const list = useListState<{ status: ActiveFilter }>({ status: 'all' });
  const [editing, setEditing] = useState<LabTest | 'new' | null>(null);
  const tests = useQuery({
    queryKey: [...queryKeys.labTests, 'manage', list.params],
    queryFn: () => labApi.tests({ ...list.params, limit: PAGE_SIZE }),
    placeholderData: keepPreviousData,
  });
  const toggle = useApiMutation((test: LabTest) => labApi.updateTest(test.id, { isActive: !test.isActive }), { invalidate: [queryKeys.labTests] });

  const columns: Column<LabTest>[] = [
    {
      key: 'name',
      header: 'Test',
      cell: (row) => (
        <div className="max-w-md">
          <p className="font-semibold text-slate-900">{row.name}</p>
          <p className="truncate text-xs text-slate-500">{row.description}</p>
        </div>
      ),
    },
    { key: 'price', header: 'Price', align: 'right', cell: (row) => formatCurrency(row.price) },
    { key: 'turnaround', header: 'Turnaround', hideBelow: 'sm', cell: (row) => formatTurnaround(row.turnaroundHours) },
    { key: 'status', header: 'Status', cell: (row) => <Badge tone={row.isActive ? 'green' : 'slate'} dot>{row.isActive ? 'Active' : 'Inactive'}</Badge> },
    {
      key: 'actions',
      header: 'Actions',
      align: 'right',
      cell: (row) => (
        <div className="flex justify-end gap-1.5">
          <Button size="icon" variant="ghost" aria-label={`Edit ${row.name}`} onClick={() => setEditing(row)}>
            <Pencil className="h-4 w-4" />
          </Button>
          <Button size="sm" variant="outline" loading={toggle.isPending && toggle.variables?.id === row.id} onClick={() => toggle.mutate(row)}>
            {row.isActive ? 'Deactivate' : 'Activate'}
          </Button>
        </div>
      ),
    },
  ];

  return (
    <>
      <Card>
        <Toolbar>
          <SearchInput value={list.search} onChange={list.setSearch} placeholder="Search lab tests" />
          <Select aria-label="Filter by status" value={list.filters.status} onChange={(event) => list.setFilter('status', event.target.value as ActiveFilter)} wrapperClassName="w-full sm:ml-auto sm:w-36">
            <option value="all">All statuses</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </Select>
          <Button leftIcon={<Plus className="h-4 w-4" />} onClick={() => setEditing('new')}>
            Add test
          </Button>
        </Toolbar>
        <DataTable
          columns={columns}
          rows={tests.data?.items}
          rowKey={(row) => row.id}
          isLoading={tests.isPending}
          isRefreshing={tests.isPlaceholderData}
          error={tests.error}
          onRetry={() => void tests.refetch()}
          meta={tests.data?.meta}
          onPageChange={list.setPage}
          empty={{ title: 'No lab tests match these filters' }}
        />
      </Card>
      <Modal open={editing !== null} onClose={() => setEditing(null)} title={editing === 'new' ? 'Add lab test' : 'Edit lab test'}>
        {editing !== null && <TestForm test={editing === 'new' ? null : editing} onDone={() => setEditing(null)} />}
      </Modal>
    </>
  );
};

type Tab = 'tests' | 'bookings';

const LabPage = () => {
  const user = useCurrentUser();
  const [searchParams, setSearchParams] = useSearchParams();
  const defaultTab: Tab = user.role === 'PATIENT' ? 'tests' : 'bookings';
  const requested = searchParams.get('tab');
  const tab: Tab = user.role === 'DOCTOR' ? 'bookings' : requested === 'tests' || requested === 'bookings' ? requested : defaultTab;
  const setTab = (next: Tab) => setSearchParams(next === defaultTab ? {} : { tab: next }, { replace: true });

  const copy = {
    PATIENT: { title: 'Lab Tests', description: 'Book a test, track its status and download your reports.' },
    DOCTOR: { title: 'Lab Orders', description: 'Track the lab tests you ordered for your patients.' },
    ADMIN: { title: 'Lab Tests', description: 'Move bookings through the lab workflow and manage the test catalogue.' },
    PHARMACIST: { title: 'Lab Tests', description: '' },
  }[user.role];

  return (
    <>
      <PageHeader
        title={copy.title}
        description={copy.description}
        actions={
          user.role !== 'DOCTOR' && (
            <Tabs
              value={tab}
              onChange={setTab}
              options={
                user.role === 'PATIENT'
                  ? [
                      { value: 'tests', label: 'Book a test' },
                      { value: 'bookings', label: 'My bookings' },
                    ]
                  : [
                      { value: 'bookings', label: 'Bookings' },
                      { value: 'tests', label: 'Test catalogue' },
                    ]
              }
            />
          )
        }
      />
      {tab === 'bookings' ? <Bookings /> : user.role === 'ADMIN' ? <TestManager /> : <TestCatalogue onBooked={() => setTab('bookings')} />}
    </>
  );
};

export default LabPage;
