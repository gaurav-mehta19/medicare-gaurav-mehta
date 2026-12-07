import { useQuery } from '@tanstack/react-query';
import { CalendarClock, CalendarPlus, ClipboardList, Download, FlaskConical, Pill, Wallet } from 'lucide-react';
import { Link } from 'react-router';
import { dashboardApi, queryKeys } from '@/api';
import { Async, Avatar, Button, buttonClass, Card, CardBody, CardHeader, DataTable, EmptyState, StatCard, StatGrid, StatusBadge, type Column } from '@/components/ui';
import { useCurrentUser } from '@/context/AuthContext';
import { useAppointmentActions } from '@/features/appointments/useAppointmentActions';
import { APPOINTMENT_STATUS } from '@/lib/constants';
import { formatCurrency, formatDate, formatSlot } from '@/lib/format';
import type { Appointment } from '@/types';

const quickActions = [
  { to: '/doctors', label: 'Book Appointment', icon: CalendarPlus },
  { to: '/pharmacy', label: 'Order Medicine', icon: Pill },
  { to: '/lab-tests', label: 'Book Lab Test', icon: FlaskConical },
  { to: '/lab-tests?tab=bookings', label: 'Download Report', icon: Download },
];

const visitColumns: Column<Appointment>[] = [
  { key: 'date', header: 'Date', cell: (row) => <span className="font-semibold text-slate-900">{formatDate(row.date, 'dd MMM yyyy')}</span> },
  { key: 'doctor', header: 'Doctor', cell: (row) => row.doctor.name },
  { key: 'reason', header: 'Reason', hideBelow: 'sm', className: 'max-w-64 truncate', cell: (row) => row.reason },
  { key: 'rx', header: 'Prescription', hideBelow: 'md', cell: (row) => (row.prescriptionId ? 'Available' : 'None') },
  { key: 'status', header: 'Status', cell: (row) => <StatusBadge status={row.status} map={APPOINTMENT_STATUS} /> },
];

const PatientDashboard = () => {
  const user = useCurrentUser();
  const actions = useAppointmentActions();
  const dashboard = useQuery({ queryKey: [...queryKeys.dashboard, 'patient'], queryFn: dashboardApi.patient });
  const kpis = dashboard.data?.kpis;
  const loading = dashboard.isPending;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Namaste, {user.name.split(' ')[0]}</h1>
        <p className="mt-1 text-sm text-slate-500">Here is your health summary for today.</p>
      </div>

      <StatGrid>
        <StatCard label="Upcoming" value={kpis?.upcomingAppointments} hint="appointments" icon={CalendarClock} loading={loading} />
        <StatCard label="Prescriptions" value={kpis?.activePrescriptions} hint="active in the last 30 days" icon={ClipboardList} tone="blue" loading={loading} />
        <StatCard label="Lab Reports" value={kpis?.labReportsReady} hint={kpis ? `ready, ${kpis.labInProgress} in progress` : undefined} icon={FlaskConical} tone="violet" loading={loading} />
        <StatCard label="Medicines" value={kpis ? formatCurrency(kpis.medicineSpendThisMonth) : undefined} hint="spent this month" icon={Wallet} tone="amber" loading={loading} />
      </StatGrid>

      <Async query={dashboard} loading={<Card className="h-64 animate-pulse bg-slate-100" />}>
        {(data) => (
          <>
            <div className="grid gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
              <Card>
                <CardHeader title="Next appointment" />
                <CardBody>
                  {data.nextAppointment ? (
                    <div>
                      <div className="flex items-center gap-4">
                        <Avatar name={data.nextAppointment.doctor.name} size="lg" />
                        <div className="min-w-0">
                          <p className="truncate text-lg font-semibold text-slate-900">{data.nextAppointment.doctor.name}</p>
                          <p className="text-sm text-slate-500">
                            {data.nextAppointment.doctor.specialization} &middot; {formatSlot(data.nextAppointment.date, data.nextAppointment.time)}
                          </p>
                          <p className="mt-1 truncate text-sm text-slate-600">{data.nextAppointment.reason}</p>
                        </div>
                      </div>
                      <div className="mt-5 flex flex-wrap gap-2">
                        <Button onClick={() => actions.open('detail', data.nextAppointment as Appointment)}>View Details</Button>
                        <Button variant="outline" onClick={() => actions.open('reschedule', data.nextAppointment as Appointment)}>
                          Reschedule
                        </Button>
                        <Button variant="ghost" className="text-red-600 hover:bg-red-50 hover:text-red-700" onClick={() => actions.open('cancel', data.nextAppointment as Appointment)}>
                          Cancel
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <EmptyState
                      icon={CalendarClock}
                      title="No upcoming appointments"
                      description="Find a doctor and book a slot in three clicks."
                      action={
                        <Link to="/doctors" className={buttonClass()}>
                          Find a doctor
                        </Link>
                      }
                      className="py-6"
                    />
                  )}
                </CardBody>
              </Card>

              <Card className="bg-brand-800 text-white">
                <CardBody>
                  <h2 className="text-base font-semibold">Quick actions</h2>
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    {quickActions.map((action) => (
                      <Link key={action.label} to={action.to} className="flex flex-col items-start gap-2 rounded-xl bg-white p-3.5 text-sm font-semibold text-brand-900 transition-transform hover:-translate-y-0.5">
                        <action.icon className="h-5 w-5 text-brand-700" />
                        {action.label}
                      </Link>
                    ))}
                  </div>
                </CardBody>
              </Card>
            </div>

            <Card>
              <CardHeader
                title="Recent visits & prescriptions"
                action={
                  <Link to="/appointments" className="text-sm font-semibold text-brand-700 hover:underline">
                    View all
                  </Link>
                }
              />
              <div className="mt-3">
                <DataTable
                  columns={visitColumns}
                  rows={data.recentVisits}
                  rowKey={(row) => row.id}
                  isLoading={false}
                  onRowClick={(row) => actions.open('detail', row)}
                  empty={{ title: 'No past visits yet', description: 'Completed and cancelled appointments will appear here.' }}
                />
              </div>
            </Card>
          </>
        )}
      </Async>
      {actions.dialogs}
    </div>
  );
};

export default PatientDashboard;
