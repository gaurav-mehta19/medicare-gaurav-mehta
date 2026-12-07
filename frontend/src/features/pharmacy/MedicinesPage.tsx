import { zodResolver } from '@hookform/resolvers/zod';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { AlertTriangle, ArchiveRestore, Pencil, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { medicineApi, queryKeys, type MedicineFilters } from '@/api';
import { Badge, Button, Card, ConfirmDialog, DataTable, Input, Modal, PageHeader, SearchInput, Select, Textarea, Toolbar, type Column } from '@/components/ui';
import { useApiMutation } from '@/hooks/useApiMutation';
import { useListState } from '@/hooks/useListState';
import { PAGE_SIZE, STOCK_STATUS } from '@/lib/constants';
import { formatCurrency, formatDate } from '@/lib/format';
import { applyServerErrors, dateField, moneyField } from '@/lib/validation';
import type { Medicine } from '@/types';

const schema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(120),
  category: z.string().trim().min(2, 'Category is required').max(60),
  description: z.string().trim().max(1000, 'Description is too long'),
  price: moneyField,
  stock: z.coerce.number<number>('Stock is required').int('Stock must be a whole number').min(0, 'Stock cannot be negative'),
  expiryDate: dateField,
});

type FormValues = z.infer<typeof schema>;
type Filters = { category: string; stock: NonNullable<MedicineFilters['stock']>; status: NonNullable<MedicineFilters['status']> };

const fieldNames = ['name', 'category', 'description', 'price', 'stock', 'expiryDate'] as const;

const MedicineForm = ({ medicine, categories, onDone }: { medicine: Medicine | null; categories: string[]; onDone: () => void }) => {
  const { register, handleSubmit, setError, formState } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: medicine
      ? { name: medicine.name, category: medicine.category, description: medicine.description, price: medicine.price, stock: medicine.stock, expiryDate: medicine.expiryDate }
      : { name: '', category: '', description: '', price: 0, stock: 0, expiryDate: '' },
  });
  const { errors } = formState;
  const save = useApiMutation((values: FormValues) => (medicine ? medicineApi.update(medicine.id, values) : medicineApi.create(values)), {
    invalidate: [queryKeys.medicines],
    silentError: false,
    onSuccess: onDone,
    onError: (error) => applyServerErrors(error, setError, fieldNames),
  });

  return (
    <form onSubmit={handleSubmit((values) => save.mutate(values))} noValidate className="space-y-4">
      <Input label="Medicine name" required placeholder="Paracetamol 650" error={errors.name?.message} {...register('name')} />
      <Input label="Category" required list="medicine-categories" placeholder="Fever & Pain" error={errors.category?.message} {...register('category')} />
      <datalist id="medicine-categories">
        {categories.map((category) => (
          <option key={category} value={category} />
        ))}
      </datalist>
      <div className="grid gap-4 sm:grid-cols-3">
        <Input label="Price (₹)" required type="number" min={0} step="0.01" error={errors.price?.message} {...register('price')} />
        <Input label="Stock (units)" required type="number" min={0} step={1} error={errors.stock?.message} {...register('stock')} />
        <Input label="Expiry date" required type="date" error={errors.expiryDate?.message} {...register('expiryDate')} />
      </div>
      <Textarea label="Description" maxLength={1000} error={errors.description?.message} {...register('description')} />
      <div className="flex justify-end gap-2 pt-2">
        <Button variant="outline" onClick={onDone}>
          Cancel
        </Button>
        <Button type="submit" loading={save.isPending}>
          {medicine ? 'Save changes' : 'Add medicine'}
        </Button>
      </div>
    </form>
  );
};

const MedicinesPage = () => {
  const list = useListState<Filters>({ category: '', stock: '', status: 'active' });
  const [editing, setEditing] = useState<Medicine | 'new' | null>(null);
  const [archiving, setArchiving] = useState<Medicine | null>(null);

  const categories = useQuery({ queryKey: [...queryKeys.medicines, 'categories'], queryFn: medicineApi.categories });
  const alerts = useQuery({ queryKey: [...queryKeys.medicines, 'alerts'], queryFn: medicineApi.alerts });
  const query = useQuery({
    queryKey: [...queryKeys.medicines, 'inventory', list.params],
    queryFn: () => medicineApi.list({ ...list.params, limit: PAGE_SIZE }),
    placeholderData: keepPreviousData,
  });
  const archive = useApiMutation((id: number) => medicineApi.archive(id), { invalidate: [queryKeys.medicines], onSuccess: () => setArchiving(null) });
  const restore = useApiMutation((id: number) => medicineApi.update(id, { isActive: true }), { invalidate: [queryKeys.medicines], successMessage: 'Medicine restored to the catalogue' });

  const columns: Column<Medicine>[] = [
    {
      key: 'name',
      header: 'Medicine',
      cell: (row) => (
        <div>
          <p className="font-semibold text-slate-900">{row.name}</p>
          <p className="text-xs text-slate-500">{row.category}</p>
        </div>
      ),
    },
    { key: 'price', header: 'Price', align: 'right', cell: (row) => formatCurrency(row.price) },
    {
      key: 'stock',
      header: 'Stock',
      cell: (row) => (
        <div className="flex items-center gap-2">
          <span className="w-10 font-semibold text-slate-900">{row.stock}</span>
          <Badge tone={STOCK_STATUS[row.stockStatus].tone}>{STOCK_STATUS[row.stockStatus].label}</Badge>
        </div>
      ),
    },
    {
      key: 'expiry',
      header: 'Expiry',
      hideBelow: 'sm',
      cell: (row) => (
        <div className="flex items-center gap-2">
          {formatDate(row.expiryDate)}
          {row.isExpired && <Badge tone="red">Expired</Badge>}
          {row.isExpiringSoon && <Badge tone="amber">Expiring soon</Badge>}
        </div>
      ),
    },
    { key: 'state', header: 'Catalogue', hideBelow: 'md', cell: (row) => <Badge tone={row.isActive ? 'green' : 'slate'}>{row.isActive ? 'Active' : 'Archived'}</Badge> },
    {
      key: 'actions',
      header: 'Actions',
      align: 'right',
      cell: (row) => (
        <div className="flex justify-end gap-1">
          <Button size="icon" variant="ghost" aria-label={`Edit ${row.name}`} onClick={() => setEditing(row)}>
            <Pencil className="h-4 w-4" />
          </Button>
          {row.isActive ? (
            <Button size="icon" variant="ghost" aria-label={`Archive ${row.name}`} className="text-red-600 hover:bg-red-50 hover:text-red-700" onClick={() => setArchiving(row)}>
              <Trash2 className="h-4 w-4" />
            </Button>
          ) : (
            <Button size="icon" variant="ghost" aria-label={`Restore ${row.name}`} loading={restore.isPending && restore.variables === row.id} onClick={() => restore.mutate(row.id)}>
              <ArchiveRestore className="h-4 w-4" />
            </Button>
          )}
        </div>
      ),
    },
  ];

  const alertCount = alerts.data ? alerts.data.lowStock.length + alerts.data.outOfStock.length + alerts.data.expired.length : 0;

  return (
    <>
      <PageHeader
        title="Medicines & Stock"
        description="Manage the medicine master, stock levels and expiry."
        actions={
          <Button leftIcon={<Plus className="h-4 w-4" />} onClick={() => setEditing('new')}>
            Add medicine
          </Button>
        }
      />

      {alerts.data && alertCount > 0 && (
        <div className="mb-6 flex flex-wrap items-center gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm text-amber-900">
          <AlertTriangle className="h-5 w-5 shrink-0 text-amber-600" />
          <p className="flex-1 font-medium">
            {alerts.data.lowStock.length} low on stock (below {alerts.data.threshold}), {alerts.data.outOfStock.length} out of stock and {alerts.data.expired.length} expired.
          </p>
          <div className="flex gap-2">
            <Button size="sm" variant="outline" onClick={() => list.setFilter('stock', 'low')}>
              Show low stock
            </Button>
            <Button size="sm" variant="outline" onClick={() => list.setFilter('stock', 'expired')}>
              Show expired
            </Button>
          </div>
        </div>
      )}

      <Card>
        <Toolbar>
          <SearchInput value={list.search} onChange={list.setSearch} placeholder="Search medicine or category" />
          <Select aria-label="Filter by category" value={list.filters.category} onChange={(event) => list.setFilter('category', event.target.value)} wrapperClassName="w-full sm:w-44 sm:ml-auto">
            <option value="">All categories</option>
            {categories.data?.map((category) => (
              <option key={category.name} value={category.name}>
                {category.name}
              </option>
            ))}
          </Select>
          <Select aria-label="Filter by stock" value={list.filters.stock} onChange={(event) => list.setFilter('stock', event.target.value as Filters['stock'])} wrapperClassName="w-full sm:w-40">
            <option value="">Any stock level</option>
            <option value="in">In stock</option>
            <option value="low">Low stock</option>
            <option value="out">Out of stock</option>
            <option value="expired">Expired</option>
          </Select>
          <Select aria-label="Filter by catalogue status" value={list.filters.status} onChange={(event) => list.setFilter('status', event.target.value as Filters['status'])} wrapperClassName="w-full sm:w-36">
            <option value="active">Active</option>
            <option value="inactive">Archived</option>
            <option value="all">All</option>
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
          empty={{ title: 'No medicines match these filters', action: <Button variant="secondary" onClick={list.reset}>Clear filters</Button> }}
        />
      </Card>

      <Modal open={editing !== null} onClose={() => setEditing(null)} title={editing === 'new' ? 'Add medicine' : 'Edit medicine'} size="lg">
        {editing !== null && <MedicineForm medicine={editing === 'new' ? null : editing} categories={categories.data?.map((category) => category.name) ?? []} onDone={() => setEditing(null)} />}
      </Modal>

      <ConfirmDialog
        open={Boolean(archiving)}
        onClose={() => setArchiving(null)}
        onConfirm={() => archiving && archive.mutate(archiving.id)}
        title="Archive this medicine?"
        description={archiving ? `${archiving.name} will be hidden from patients and doctors. Existing prescriptions and orders keep their history, and you can restore it any time.` : ''}
        confirmLabel="Archive medicine"
        tone="danger"
        loading={archive.isPending}
      />
    </>
  );
};

export default MedicinesPage;
