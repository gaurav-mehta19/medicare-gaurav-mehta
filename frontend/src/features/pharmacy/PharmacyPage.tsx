import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { BellRing, Minus, Pill, Plus, SearchX, ShoppingCart } from 'lucide-react';
import { useSearchParams } from 'react-router';
import { toast } from 'sonner';
import { medicineApi, queryKeys } from '@/api';
import { Badge, Button, Card, Chip, EmptyState, ErrorState, PageHeader, Pagination, SearchInput, SkeletonCards } from '@/components/ui';
import { useCart } from '@/context/CartContext';
import { useListState } from '@/hooks/useListState';
import { cn } from '@/lib/cn';
import { STOCK_STATUS } from '@/lib/constants';
import { formatCurrency } from '@/lib/format';
import type { Medicine } from '@/types';
import { CartDrawer } from './CartDrawer';

const MedicineCard = ({ medicine }: { medicine: Medicine }) => {
  const cart = useCart();
  const inCart = cart.quantityOf(medicine.id);
  const status = STOCK_STATUS[medicine.stockStatus];

  return (
    <Card className="flex flex-col p-4">
      <div className="flex items-start justify-between gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
          <Pill className="h-5 w-5" />
        </span>
        <Badge tone={medicine.isExpired ? 'red' : status.tone}>
          {medicine.isExpired ? 'Unavailable' : medicine.stockStatus === 'OUT_OF_STOCK' ? status.label : `${status.label} · ${medicine.stock}`}
        </Badge>
      </div>
      <h3 className="mt-3 font-semibold text-slate-900">{medicine.name}</h3>
      <p className="text-xs font-medium text-brand-700">{medicine.category}</p>
      <p className="mt-1 line-clamp-2 flex-1 text-sm text-slate-500">{medicine.description}</p>
      <div className="mt-4 flex items-center justify-between gap-3">
        <p className="text-lg font-bold text-slate-900">{formatCurrency(medicine.price)}</p>
        {!medicine.isOrderable ? (
          <Button size="sm" variant="outline" leftIcon={<BellRing className="h-3.5 w-3.5" />} onClick={() => toast.info(`We will notify you when ${medicine.name} is back in stock.`)}>
            Notify me
          </Button>
        ) : inCart === 0 ? (
          <Button size="sm" leftIcon={<Plus className="h-3.5 w-3.5" />} onClick={() => cart.add({ medicineId: medicine.id, name: medicine.name, price: medicine.price, stock: medicine.stock })}>
            Add
          </Button>
        ) : (
          <div className="flex items-center gap-1 rounded-lg bg-brand-700 p-0.5 text-white">
            <button type="button" aria-label="Decrease quantity" className="flex h-7 w-7 items-center justify-center rounded-md hover:bg-white/15" onClick={() => (inCart === 1 ? cart.remove(medicine.id) : cart.setQuantity(medicine.id, inCart - 1))}>
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="w-7 text-center text-sm font-bold">{inCart}</span>
            <button
              type="button"
              aria-label="Increase quantity"
              disabled={inCart >= medicine.stock}
              className="flex h-7 w-7 items-center justify-center rounded-md hover:bg-white/15 disabled:cursor-not-allowed disabled:opacity-40"
              onClick={() => cart.setQuantity(medicine.id, inCart + 1)}
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>
      {inCart > 0 && inCart >= medicine.stock && <p className="mt-2 text-xs font-medium text-amber-600">Only {medicine.stock} left in stock</p>}
    </Card>
  );
};

const PharmacyPage = () => {
  const cart = useCart();
  const list = useListState({ category: '' });
  const [searchParams, setSearchParams] = useSearchParams();
  const cartOpen = searchParams.get('cart') === 'open';
  const toggleCart = (open: boolean) => setSearchParams(open ? { cart: 'open' } : {}, { replace: true });

  const categories = useQuery({ queryKey: [...queryKeys.medicines, 'categories'], queryFn: medicineApi.categories, staleTime: 60_000 });
  const medicines = useQuery({
    queryKey: [...queryKeys.medicines, 'shop', list.params],
    queryFn: () => medicineApi.list({ ...list.params, limit: 12 }),
    placeholderData: keepPreviousData,
    refetchInterval: 30_000,
  });

  return (
    <>
      <PageHeader
        title="Pharmacy"
        description="Order medicines with live stock. Out-of-stock and expired items cannot be ordered."
        actions={
          <Button variant="dark" leftIcon={<ShoppingCart className="h-4 w-4" />} onClick={() => toggleCart(true)}>
            View cart ({cart.totalItems}) &middot; {formatCurrency(cart.totalAmount)}
          </Button>
        }
      />
      <Card className="mb-6 p-4 sm:p-5">
        <SearchInput value={list.search} onChange={list.setSearch} placeholder="Search medicines by name or category" className="sm:max-w-md" />
        <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
          <Chip active={list.filters.category === ''} onClick={() => list.setFilter('category', '')}>
            All
          </Chip>
          {categories.data?.map((category) => (
            <Chip key={category.name} active={list.filters.category === category.name} onClick={() => list.setFilter('category', category.name)}>
              {category.name} ({category.count})
            </Chip>
          ))}
        </div>
      </Card>

      {medicines.isError && <ErrorState error={medicines.error} onRetry={() => void medicines.refetch()} />}
      {medicines.data?.items.length === 0 && (
        <Card>
          <EmptyState icon={SearchX} title="No medicines found" description="Try another name or category." action={<Button variant="secondary" onClick={list.reset}>Reset search</Button>} />
        </Card>
      )}
      <div className={cn('grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4', medicines.isPlaceholderData && 'opacity-60 transition-opacity')}>
        {medicines.isPending && <SkeletonCards count={8} className="h-56" />}
        {medicines.data?.items.map((medicine) => <MedicineCard key={medicine.id} medicine={medicine} />)}
      </div>
      {medicines.data && <Pagination meta={medicines.data.meta} onPageChange={list.setPage} className="mt-6" />}

      <CartDrawer open={cartOpen} onClose={() => toggleCart(false)} />
    </>
  );
};

export default PharmacyPage;
