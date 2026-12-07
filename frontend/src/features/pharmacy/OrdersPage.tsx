import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { PackageCheck, Pill } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';
import { orderApi, queryKeys } from '@/api';
import { Button, buttonClass, Card, ConfirmDialog, DataTable, DetailList, Modal, PageHeader, SearchInput, StatusBadge, Tabs, Toolbar, type Column } from '@/components/ui';
import { useCurrentUser } from '@/context/AuthContext';
import { useApiMutation } from '@/hooks/useApiMutation';
import { useListState } from '@/hooks/useListState';
import { ORDER_STATUS, PAGE_SIZE } from '@/lib/constants';
import { formatCurrency, formatDateTime } from '@/lib/format';
import type { Order, OrderStatus } from '@/types';

type PendingAction = { order: Order; status: 'DELIVERED' | 'CANCELLED' } | null;

const OrdersPage = () => {
  const user = useCurrentUser();
  const isPatient = user.role === 'PATIENT';
  const list = useListState<{ status: OrderStatus | '' }>({ status: '' });
  const [selected, setSelected] = useState<Order | null>(null);
  const [pending, setPending] = useState<PendingAction>(null);

  const query = useQuery({
    queryKey: [...queryKeys.orders, 'list', list.params],
    queryFn: () => orderApi.list({ ...list.params, limit: PAGE_SIZE }),
    placeholderData: keepPreviousData,
    refetchInterval: isPatient ? false : 20_000,
  });
  const setStatus = useApiMutation(({ id, status }: { id: number; status: 'DELIVERED' | 'CANCELLED' }) => orderApi.setStatus(id, status), {
    invalidate: [queryKeys.orders, queryKeys.medicines],
    onSuccess: () => {
      setPending(null);
      setSelected(null);
    },
  });

  const columns: Column<Order>[] = [
    {
      key: 'code',
      header: 'Order',
      cell: (row) => (
        <div>
          <p className="font-semibold text-slate-900">{row.code}</p>
          <p className="text-xs text-slate-500">{formatDateTime(row.createdAt)}</p>
        </div>
      ),
    },
    ...(isPatient ? [] : [{ key: 'patient', header: 'Patient', cell: (row: Order) => row.patient.name }]),
    {
      key: 'items',
      header: 'Items',
      hideBelow: 'md',
      className: 'max-w-72 truncate',
      cell: (row) => row.items.map((item) => `${item.name} x${item.quantity}`).join(', '),
    },
    { key: 'total', header: 'Total', align: 'right', cell: (row) => <span className="font-semibold text-slate-900">{formatCurrency(row.totalAmount)}</span> },
    { key: 'status', header: 'Status', cell: (row) => <StatusBadge status={row.status} map={ORDER_STATUS} /> },
    {
      key: 'actions',
      header: 'Actions',
      align: 'right',
      cell: (row) =>
        row.status === 'PENDING' && (
          <div className="flex justify-end gap-1.5" onClick={(event) => event.stopPropagation()}>
            {!isPatient && (
              <Button size="sm" leftIcon={<PackageCheck className="h-3.5 w-3.5" />} onClick={() => setPending({ order: row, status: 'DELIVERED' })}>
                Mark delivered
              </Button>
            )}
            <Button size="sm" variant="ghost" className="text-red-600 hover:bg-red-50 hover:text-red-700" onClick={() => setPending({ order: row, status: 'CANCELLED' })}>
              Cancel
            </Button>
          </div>
        ),
    },
  ];

  return (
    <>
      <PageHeader
        title={isPatient ? 'My Orders' : 'Medicine Orders'}
        description={isPatient ? 'Track your pharmacy orders.' : 'Fulfil pending orders. Cancelling an order returns its stock.'}
        actions={
          isPatient && (
            <Link to="/pharmacy" className={buttonClass()}>
              <Pill className="h-4 w-4" />
              Order medicines
            </Link>
          )
        }
      />
      <Card>
        <Toolbar>
          <Tabs
            value={list.filters.status}
            onChange={(status) => list.setFilter('status', status)}
            options={[{ value: '', label: 'All' }, ...Object.entries(ORDER_STATUS).map(([value, { label }]) => ({ value: value as OrderStatus, label }))]}
          />
          <SearchInput value={list.search} onChange={list.setSearch} placeholder={isPatient ? 'Search order ID or medicine' : 'Search order ID, patient or medicine'} className="sm:ml-auto" />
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
          empty={{ title: 'No orders found', description: isPatient ? 'Orders you place in the pharmacy will appear here.' : 'New orders will appear here automatically.' }}
        />
      </Card>

      <Modal open={Boolean(selected)} onClose={() => setSelected(null)} title={selected ? `Order ${selected.code}` : ''} description={selected ? `Placed ${formatDateTime(selected.createdAt)}` : undefined} size="lg">
        {selected && (
          <div className="space-y-5">
            <DetailList
              columns={3}
              items={[
                ['Status', <StatusBadge key="status" status={selected.status} map={ORDER_STATUS} />],
                ['Patient', selected.patient.name],
                ['Contact', selected.patient.phone],
                ['Delivery address', selected.patient.address],
                ['Prescription', selected.prescriptionId ? 'Linked to a prescription' : 'Direct order'],
                ['Last updated', formatDateTime(selected.updatedAt)],
              ]}
            />
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full min-w-max text-left text-sm">
                <thead className="bg-slate-50 text-xs font-semibold tracking-wide text-slate-500 uppercase">
                  <tr>
                    <th className="px-4 py-2.5">Medicine</th>
                    <th className="px-4 py-2.5 text-right">Price</th>
                    <th className="px-4 py-2.5 text-right">Qty</th>
                    <th className="px-4 py-2.5 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {selected.items.map((item) => (
                    <tr key={item.id}>
                      <td className="px-4 py-2.5 font-medium text-slate-900">{item.name}</td>
                      <td className="px-4 py-2.5 text-right">{formatCurrency(item.price)}</td>
                      <td className="px-4 py-2.5 text-right">{item.quantity}</td>
                      <td className="px-4 py-2.5 text-right font-semibold">{formatCurrency(item.lineTotal)}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="border-t border-slate-200 bg-slate-50">
                    <td colSpan={3} className="px-4 py-2.5 text-right font-semibold text-slate-600">
                      Total
                    </td>
                    <td className="px-4 py-2.5 text-right text-base font-bold text-slate-900">{formatCurrency(selected.totalAmount)}</td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        )}
      </Modal>

      <ConfirmDialog
        open={Boolean(pending)}
        onClose={() => setPending(null)}
        onConfirm={() => pending && setStatus.mutate({ id: pending.order.id, status: pending.status })}
        title={pending?.status === 'DELIVERED' ? 'Mark order as delivered?' : 'Cancel this order?'}
        description={
          pending
            ? pending.status === 'DELIVERED'
              ? `Confirm that ${pending.order.code} has been handed over to ${pending.order.patient.name}.`
              : `${pending.order.code} will be cancelled and its medicines returned to stock.`
            : ''
        }
        confirmLabel={pending?.status === 'DELIVERED' ? 'Mark delivered' : 'Cancel order'}
        tone={pending?.status === 'DELIVERED' ? 'primary' : 'danger'}
        loading={setStatus.isPending}
      />
    </>
  );
};

export default OrdersPage;
