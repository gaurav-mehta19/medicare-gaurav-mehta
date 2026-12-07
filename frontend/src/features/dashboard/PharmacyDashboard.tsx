import { useQuery } from '@tanstack/react-query';
import { AlertTriangle, Package, PackageCheck, ShoppingBag, TrendingUp, Wallet } from 'lucide-react';
import { Link } from 'react-router';
import { dashboardApi, queryKeys } from '@/api';
import { Async, Badge, buttonClass, Card, CardBody, CardHeader, EmptyState, PageHeader, StatCard, StatGrid } from '@/components/ui';
import { formatCurrency, formatDate, formatRelative } from '@/lib/format';
import type { Medicine } from '@/types';

const AlertList = ({ medicines, kind }: { medicines: Medicine[]; kind: 'stock' | 'expiry' }) => (
  <ul className="divide-y divide-slate-100">
    {medicines.map((medicine) => (
      <li key={medicine.id} className="flex items-center justify-between gap-3 py-2.5 text-sm">
        <div className="min-w-0">
          <p className="truncate font-semibold text-slate-900">{medicine.name}</p>
          <p className="text-xs text-slate-500">{medicine.category}</p>
        </div>
        {kind === 'stock' ? (
          <Badge tone={medicine.stock === 0 ? 'red' : 'amber'}>{medicine.stock === 0 ? 'Out of stock' : `${medicine.stock} left`}</Badge>
        ) : (
          <Badge tone={medicine.isExpired ? 'red' : 'amber'}>{medicine.isExpired ? `Expired ${formatDate(medicine.expiryDate)}` : `Expires ${formatDate(medicine.expiryDate)}`}</Badge>
        )}
      </li>
    ))}
  </ul>
);

const PharmacyDashboard = () => {
  const dashboard = useQuery({ queryKey: [...queryKeys.dashboard, 'pharmacy'], queryFn: dashboardApi.pharmacy, refetchInterval: 30_000 });
  const kpis = dashboard.data?.kpis;
  const loading = dashboard.isPending;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Pharmacy Dashboard"
        description="Stock health, alerts and orders waiting for fulfilment."
        actions={
          <Link to="/medicines" className={buttonClass()}>
            <Package className="h-4 w-4" />
            Manage stock
          </Link>
        }
      />
      <StatGrid>
        <StatCard label="Pending orders" value={kpis?.pendingOrders} hint={kpis ? `${kpis.deliveredToday} delivered today` : undefined} icon={ShoppingBag} tone="blue" loading={loading} />
        <StatCard label="Low stock" value={kpis?.lowStock} hint={kpis ? `${kpis.outOfStock} out of stock` : undefined} icon={AlertTriangle} tone="amber" loading={loading} />
        <StatCard label="Expired" value={kpis?.expired} hint={kpis ? `${kpis.expiringSoon} expiring within 30 days` : undefined} icon={PackageCheck} tone="red" loading={loading} />
        <StatCard label="Sales today" value={kpis ? formatCurrency(kpis.salesToday) : undefined} hint={kpis ? `${formatCurrency(kpis.salesThisMonth)} this month` : undefined} icon={Wallet} loading={loading} />
      </StatGrid>

      <Async query={dashboard} loading={<Card className="h-72 animate-pulse bg-slate-100" />}>
        {(data) => {
          const stockAlerts = [...data.alerts.outOfStock, ...data.alerts.lowStock];
          const expiryAlerts = [...data.alerts.expired, ...data.alerts.expiringSoon];
          return (
            <div className="grid gap-6 lg:grid-cols-2">
              <Card>
                <CardHeader title="Low stock alert" description={`Medicines below ${data.alerts.threshold} units`} action={<Link to="/medicines" className="text-sm font-semibold text-brand-700 hover:underline">Restock</Link>} />
                <CardBody>{stockAlerts.length === 0 ? <EmptyState icon={PackageCheck} title="Stock levels are healthy" className="py-6" /> : <AlertList medicines={stockAlerts} kind="stock" />}</CardBody>
              </Card>
              <Card>
                <CardHeader title="Expiry watch" description="Expired medicines cannot be ordered by patients" />
                <CardBody>{expiryAlerts.length === 0 ? <EmptyState icon={PackageCheck} title="Nothing is expiring soon" className="py-6" /> : <AlertList medicines={expiryAlerts} kind="expiry" />}</CardBody>
              </Card>
              <Card>
                <CardHeader title="Orders to fulfil" action={<Link to="/orders" className="text-sm font-semibold text-brand-700 hover:underline">View all</Link>} />
                <CardBody>
                  {data.pendingOrders.length === 0 ? (
                    <EmptyState icon={ShoppingBag} title="No pending orders" className="py-6" />
                  ) : (
                    <ul className="divide-y divide-slate-100">
                      {data.pendingOrders.map((order) => (
                        <li key={order.id} className="flex items-center justify-between gap-3 py-2.5 text-sm">
                          <div className="min-w-0">
                            <p className="font-semibold text-slate-900">
                              {order.code} &middot; {order.patient.name}
                            </p>
                            <p className="truncate text-xs text-slate-500">
                              {order.items.map((item) => `${item.name} x${item.quantity}`).join(', ')}
                            </p>
                          </div>
                          <div className="shrink-0 text-right">
                            <p className="font-semibold text-slate-900">{formatCurrency(order.totalAmount)}</p>
                            <p className="text-xs text-slate-400">{formatRelative(order.createdAt)}</p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </CardBody>
              </Card>
              <Card>
                <CardHeader title="Top selling medicines" />
                <CardBody>
                  {data.topSelling.length === 0 ? (
                    <EmptyState icon={TrendingUp} title="No sales yet" className="py-6" />
                  ) : (
                    <ul className="space-y-3">
                      {data.topSelling.map((medicine) => (
                        <li key={medicine.id} className="text-sm">
                          <div className="flex justify-between gap-3">
                            <span className="truncate font-semibold text-slate-900">{medicine.name}</span>
                            <span className="shrink-0 text-slate-500">
                              {medicine.units} units &middot; {formatCurrency(medicine.revenue)}
                            </span>
                          </div>
                          <div className="mt-1.5 h-1.5 rounded-full bg-slate-100">
                            <div className="h-1.5 rounded-full bg-brand-500" style={{ width: `${(medicine.units / (data.topSelling[0]?.units || 1)) * 100}%` }} />
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </CardBody>
              </Card>
            </div>
          );
        }}
      </Async>
    </div>
  );
};

export default PharmacyDashboard;
