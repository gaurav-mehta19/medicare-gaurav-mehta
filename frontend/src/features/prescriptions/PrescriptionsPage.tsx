import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { Download, Pencil, ShoppingCart } from 'lucide-react';
import { Link, useNavigate, useSearchParams } from 'react-router';
import { toast } from 'sonner';
import { prescriptionApi, queryKeys } from '@/api';
import { Async, Badge, Button, buttonClass, Card, DataTable, DetailList, Modal, PageHeader, SearchInput, StatusBadge, Toolbar, type Column } from '@/components/ui';
import { useCurrentUser } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import { useDownload } from '@/hooks/useDownload';
import { useListState } from '@/hooks/useListState';
import { LAB_STATUS, PAGE_SIZE } from '@/lib/constants';
import { formatCurrency, formatDate, titleCase } from '@/lib/format';
import type { Prescription } from '@/types';

const PrescriptionDetail = ({ prescription, onClose }: { prescription: Prescription; onClose: () => void }) => {
  const user = useCurrentUser();
  const cart = useCart();
  const navigate = useNavigate();
  const { download, isDownloading } = useDownload();
  const orderable = prescription.items.filter((item) => item.isOrderable);
  const estimate = orderable.reduce((sum, item) => sum + item.price * Math.min(item.quantity, item.stock), 0);

  const orderMedicines = () => {
    cart.replace(
      orderable.map((item) => ({ medicineId: item.medicineId, name: item.medicineName, price: item.price, stock: item.stock, quantity: Math.min(item.quantity, item.stock) })),
      prescription.id,
    );
    const skipped = prescription.items.length - orderable.length;
    toast.success(skipped > 0 ? `Added ${orderable.length} medicines to cart. ${skipped} unavailable item(s) were skipped.` : 'Prescription medicines added to your cart');
    onClose();
    navigate('/pharmacy?cart=open');
  };

  return (
    <div className="space-y-5">
      <div className="rounded-xl bg-brand-50/70 p-4">
        <p className="text-lg font-bold text-brand-900">
          Rx &middot; {prescription.doctor.name}
        </p>
        <p className="text-sm text-brand-800">
          {prescription.doctor.qualifications} &middot; {prescription.doctor.specialization}
        </p>
      </div>
      <DetailList
        columns={3}
        items={[
          ['Patient', prescription.patient.name],
          ['Age / Gender', [prescription.patient.age ? `${prescription.patient.age} yrs` : null, prescription.patient.gender ? titleCase(prescription.patient.gender) : null].filter(Boolean).join(' / ')],
          ['Visit date', formatDate(prescription.appointment.date)],
          ['Diagnosis', prescription.diagnosis],
          ['Allergies', prescription.patient.allergies ?? 'None reported'],
          ['Visit ID', prescription.appointment.code],
        ]}
      />
      <div className="overflow-x-auto rounded-xl border border-slate-200">
        <table className="w-full min-w-max text-left text-sm">
          <thead className="bg-slate-50 text-xs font-semibold tracking-wide text-slate-500 uppercase">
            <tr>
              <th className="px-4 py-2.5">Medicine</th>
              <th className="px-4 py-2.5">Dose</th>
              <th className="px-4 py-2.5">Frequency</th>
              <th className="px-4 py-2.5">Duration</th>
              <th className="px-4 py-2.5 text-right">Qty</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {prescription.items.map((item) => (
              <tr key={item.id}>
                <td className="px-4 py-2.5">
                  <p className="font-semibold text-slate-900">{item.medicineName}</p>
                  {!item.isOrderable && <p className="text-xs font-medium text-red-600">Currently unavailable in pharmacy</p>}
                </td>
                <td className="px-4 py-2.5">{item.dose}</td>
                <td className="px-4 py-2.5">{item.frequency}</td>
                <td className="px-4 py-2.5">{item.duration}</td>
                <td className="px-4 py-2.5 text-right">{item.quantity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {prescription.notes && (
        <div>
          <p className="text-xs font-medium tracking-wide text-slate-500 uppercase">Advice</p>
          <p className="mt-1 text-sm leading-relaxed text-slate-800">{prescription.notes}</p>
        </div>
      )}
      {prescription.labTests.length > 0 && (
        <div>
          <p className="mb-2 text-xs font-medium tracking-wide text-slate-500 uppercase">Lab tests ordered</p>
          <div className="flex flex-wrap gap-2">
            {prescription.labTests.map((test) => (
              <span key={test.bookingId} className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-1.5 text-sm">
                {test.name}
                <StatusBadge status={test.status} map={LAB_STATUS} />
              </span>
            ))}
          </div>
        </div>
      )}
      <div className="flex flex-wrap items-center justify-end gap-2 border-t border-slate-100 pt-4">
        <Button variant="outline" leftIcon={<Download className="h-4 w-4" />} loading={isDownloading('pdf')} onClick={() => download('pdf', () => prescriptionApi.downloadPdf(prescription.id, prescription.code))}>
          Download PDF
        </Button>
        {(user.role === 'DOCTOR' || user.role === 'ADMIN') && (
          <Link to={`/appointments/${prescription.appointment.id}/prescription`} className={buttonClass({ variant: 'secondary' })}>
            <Pencil className="h-4 w-4" />
            Edit prescription
          </Link>
        )}
        {user.role === 'PATIENT' && (
          <Button leftIcon={<ShoppingCart className="h-4 w-4" />} disabled={orderable.length === 0} onClick={orderMedicines}>
            {orderable.length === 0 ? 'Medicines unavailable' : `Order medicines (${formatCurrency(estimate)})`}
          </Button>
        )}
      </div>
    </div>
  );
};

const PrescriptionsPage = () => {
  const user = useCurrentUser();
  const list = useListState({});
  const [searchParams, setSearchParams] = useSearchParams();
  const openId = Number(searchParams.get('open')) || null;
  const close = () => setSearchParams({}, { replace: true });

  const query = useQuery({
    queryKey: [...queryKeys.prescriptions, 'list', list.params],
    queryFn: () => prescriptionApi.list({ ...list.params, limit: PAGE_SIZE }),
    placeholderData: keepPreviousData,
  });
  const selected = useQuery({ queryKey: [...queryKeys.prescriptions, openId], queryFn: () => prescriptionApi.get(openId as number), enabled: openId !== null });

  const columns: Column<Prescription>[] = [
    {
      key: 'code',
      header: 'Prescription',
      cell: (row) => (
        <div>
          <p className="font-semibold text-slate-900">{row.code}</p>
          <p className="text-xs text-slate-500">{formatDate(row.createdAt)}</p>
        </div>
      ),
    },
    ...(user.role === 'DOCTOR' ? [] : [{ key: 'doctor', header: 'Doctor', cell: (row: Prescription) => `${row.doctor.name}` }]),
    ...(user.role === 'PATIENT' ? [] : [{ key: 'patient', header: 'Patient', cell: (row: Prescription) => row.patient.name }]),
    { key: 'diagnosis', header: 'Diagnosis', hideBelow: 'md', className: 'max-w-56 truncate', cell: (row) => row.diagnosis || 'Not recorded' },
    {
      key: 'medicines',
      header: 'Medicines',
      hideBelow: 'sm',
      cell: (row) => (
        <div className="flex flex-wrap gap-1">
          <Badge tone="brand">{row.items.length} medicine{row.items.length === 1 ? '' : 's'}</Badge>
          {row.labTests.length > 0 && <Badge tone="violet">{row.labTests.length} lab test{row.labTests.length === 1 ? '' : 's'}</Badge>}
        </div>
      ),
    },
    {
      key: 'action',
      header: '',
      align: 'right',
      cell: (row) => (
        <Button size="sm" variant="secondary" onClick={() => setSearchParams({ open: String(row.id) })}>
          View
        </Button>
      ),
    },
  ];

  return (
    <>
      <PageHeader
        title={user.role === 'PATIENT' ? 'My Prescriptions' : 'Prescriptions'}
        description={user.role === 'PATIENT' ? 'View, download and order medicines from your prescriptions.' : user.role === 'DOCTOR' ? 'Prescriptions you have written.' : 'All prescriptions issued by the hospital.'}
      />
      <Card>
        <Toolbar>
          <SearchInput value={list.search} onChange={list.setSearch} placeholder="Search diagnosis, medicine, doctor or patient" className="sm:max-w-md" />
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
          onRowClick={(row) => setSearchParams({ open: String(row.id) })}
          empty={{ title: 'No prescriptions found', description: user.role === 'PATIENT' ? 'Prescriptions appear here after a doctor completes your visit.' : 'Prescriptions will appear here once written.' }}
        />
      </Card>

      <Modal open={openId !== null} onClose={close} title={selected.data ? `Prescription ${selected.data.code}` : 'Prescription'} size="lg">
        <Async query={selected}>{(prescription) => <PrescriptionDetail prescription={prescription} onClose={close} />}</Async>
      </Modal>
    </>
  );
};

export default PrescriptionsPage;
