import { useQuery } from '@tanstack/react-query';
import { CalendarCheck, Download, IndianRupee, Stethoscope, Users } from 'lucide-react';
import { Link } from 'react-router';
import { dashboardApi, queryKeys } from '@/api';
import { AppointmentsBarChart, DepartmentDonut, RevenueLineChart } from '@/components/shared/Charts';
import { Async, Avatar, Badge, Button, Card, CardBody, CardHeader, DataTable, EmptyState, PageHeader, StatCard, StatGrid, StatusBadge, type Column } from '@/components/ui';
import { useDownload } from '@/hooks/useDownload';
import { APPOINTMENT_STATUS } from '@/lib/constants';
import { formatCompactCurrency, formatCurrency, formatDate, formatNumber, formatRelative, formatTime } from '@/lib/format';
import type { Appointment } from '@/types';

const appointmentColumns: Column<Appointment>[] = [
  { key: 'patient', header: 'Patient', cell: (row) => <span className="font-semibold text-slate-900">{row.patient.name}</span> },
  { key: 'doctor', header: 'Doctor', cell: (row) => row.doctor.name },
  { key: 'when', header: 'When', hideBelow: 'sm', cell: (row) => `${formatDate(row.date, 'dd MMM')}, ${formatTime(row.time)}` },
  { key: 'status', header: 'Status', cell: (row) => <StatusBadge status={row.status} map={APPOINTMENT_STATUS} /> },
];

const AdminDashboard = () => {
  const dashboard = useQuery({ queryKey: [...queryKeys.dashboard, 'admin'], queryFn: dashboardApi.admin, refetchInterval: 20_000 });
  const { download, isDownloading } = useDownload();
  const kpis = dashboard.data?.kpis;
  const loading = dashboard.isPending;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Admin Overview"
        description="Hospital performance at a glance. Refreshes automatically from live data."
        actions={
          <Button variant="outline" leftIcon={<Download className="h-4 w-4" />} loading={isDownloading('appointments')} onClick={() => download('appointments', () => dashboardApi.exportReport('appointments'))}>
            Export report
          </Button>
        }
      />

      <StatGrid>
        <StatCard label="Total patients" value={kpis ? formatNumber(kpis.totalPatients) : undefined} hint={kpis ? `+${kpis.newPatientsThisWeek} this week` : undefined} icon={Users} loading={loading} />
        <StatCard label="Doctors" value={kpis?.totalDoctors} hint={kpis ? `${kpis.activeDoctors} active in ${kpis.departments} departments` : undefined} icon={Stethoscope} tone="blue" loading={loading} />
        <StatCard label="Today's appointments" value={kpis?.todayAppointments} hint={kpis ? `${kpis.todayCompleted} completed, ${kpis.todayPending} pending` : undefined} icon={CalendarCheck} tone="violet" loading={loading} />
        <StatCard label="Revenue" value={kpis ? formatCompactCurrency(kpis.revenue.total) : undefined} hint={kpis ? `${formatCurrency(kpis.revenueThisMonth.total)} this month` : undefined} icon={IndianRupee} tone="amber" loading={loading} />
      </StatGrid>

      <Async query={dashboard} loading={<Card className="h-80 animate-pulse bg-slate-100" />}>
        {(data) => (
          <>
            <div className="grid gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
              <Card>
                <CardHeader title="Appointments, last 7 days" description={`${data.kpis.totalAppointments} appointments recorded in total`} />
                <CardBody>
                  <AppointmentsBarChart data={data.appointmentsLast7Days} highlightDate={data.today} />
                </CardBody>
              </Card>
              <Card>
                <CardHeader title="Patients by department" />
                <CardBody>{data.patientsByDepartment.length === 0 ? <EmptyState title="No appointments yet" className="py-10" /> : <DepartmentDonut data={data.patientsByDepartment} />}</CardBody>
              </Card>
            </div>

            <Card>
              <CardHeader
                title="Revenue trend, last 7 days"
                description={`Consultations ${formatCurrency(data.kpis.revenue.consultations)} + pharmacy ${formatCurrency(data.kpis.revenue.pharmacy)} all time`}
              />
              <CardBody>
                <RevenueLineChart data={data.revenueLast7Days} />
              </CardBody>
            </Card>

            <div className="grid gap-6 xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
              <Card>
                <CardHeader title="Latest appointments" action={<Link to="/appointments" className="text-sm font-semibold text-brand-700 hover:underline">View all</Link>} />
                <div className="mt-3">
                  <DataTable columns={appointmentColumns} rows={data.latestAppointments} rowKey={(row) => row.id} isLoading={false} empty={{ title: 'No appointments yet' }} />
                </div>
              </Card>

              <div className="space-y-6">
                <Card>
                  <CardHeader title="Low-stock medicines" description={`${data.kpis.lowStockCount} need attention`} action={<Link to="/medicines" className="text-sm font-semibold text-brand-700 hover:underline">Manage</Link>} />
                  <CardBody>
                    {data.lowStockMedicines.length === 0 ? (
                      <EmptyState title="Stock levels are healthy" className="py-6" />
                    ) : (
                      <ul className="divide-y divide-slate-100">
                        {data.lowStockMedicines.map((medicine) => (
                          <li key={medicine.id} className="flex items-center justify-between gap-3 py-2 text-sm">
                            <span className="truncate font-medium text-slate-800">{medicine.name}</span>
                            <Badge tone={medicine.stock === 0 ? 'red' : 'amber'}>{medicine.stock === 0 ? 'Out of stock' : `${medicine.stock} left`}</Badge>
                          </li>
                        ))}
                      </ul>
                    )}
                  </CardBody>
                </Card>
                <Card>
                  <CardHeader title="Recent registrations" action={<Link to="/admin/patients" className="text-sm font-semibold text-brand-700 hover:underline">View all</Link>} />
                  <CardBody>
                    <ul className="space-y-3">
                      {data.recentRegistrations.map((patient) => (
                        <li key={patient.id} className="flex items-center gap-3 text-sm">
                          <Avatar name={patient.name} size="sm" />
                          <div className="min-w-0 flex-1">
                            <p className="truncate font-semibold text-slate-900">{patient.name}</p>
                            <p className="truncate text-xs text-slate-500">{patient.email}</p>
                          </div>
                          <span className="shrink-0 text-xs text-slate-400">{formatRelative(patient.createdAt)}</span>
                        </li>
                      ))}
                    </ul>
                  </CardBody>
                </Card>
              </div>
            </div>
          </>
        )}
      </Async>
    </div>
  );
};

export default AdminDashboard;
