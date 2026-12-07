import { useQuery } from '@tanstack/react-query';
import { CalendarCheck, Check, ClipboardPlus, Clock, Star, UserX, Users, Wallet } from 'lucide-react';
import { Link } from 'react-router';
import { dashboardApi, queryKeys } from '@/api';
import { AppointmentsBarChart } from '@/components/shared/Charts';
import { Async, Avatar, Button, buttonClass, Card, CardBody, CardHeader, EmptyState, PageHeader, StatCard, StatGrid, StatusBadge } from '@/components/ui';
import { useCurrentUser } from '@/context/AuthContext';
import { useAppointmentActions } from '@/features/appointments/useAppointmentActions';
import { APPOINTMENT_STATUS } from '@/lib/constants';
import { formatCurrency, formatDate, formatTime } from '@/lib/format';

const DoctorDashboard = () => {
  const user = useCurrentUser();
  const actions = useAppointmentActions();
  const dashboard = useQuery({ queryKey: [...queryKeys.dashboard, 'doctor'], queryFn: dashboardApi.doctor, refetchInterval: 30_000 });
  const kpis = dashboard.data?.kpis;
  const loading = dashboard.isPending;

  return (
    <div className="space-y-6">
      <PageHeader title={`Good day, ${user.name}`} description={dashboard.data ? `Your queue for ${formatDate(dashboard.data.today, 'EEEE, dd MMMM yyyy')}` : 'Loading your queue'} />

      <StatGrid>
        <StatCard label="Today's patients" value={kpis?.todayTotal} hint={kpis ? `${kpis.todayPending} waiting, ${kpis.todayCompleted} done` : undefined} icon={CalendarCheck} loading={loading} />
        <StatCard label="Next 7 days" value={kpis?.upcomingNext7Days} hint="confirmed appointments" icon={Clock} tone="blue" loading={loading} />
        <StatCard label="Total patients" value={kpis?.totalPatients} hint={kpis ? `${kpis.prescriptionsWritten} prescriptions written` : undefined} icon={Users} tone="violet" loading={loading} />
        <StatCard label="Earnings this month" value={kpis ? formatCurrency(kpis.earningsThisMonth) : undefined} hint={kpis ? `Rating ${kpis.rating.toFixed(1)} from ${kpis.ratingCount} reviews` : undefined} icon={Wallet} tone="amber" loading={loading} />
      </StatGrid>

      <Async query={dashboard} loading={<Card className="h-72 animate-pulse bg-slate-100" />}>
        {(data) => (
          <div className="grid gap-6 xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
            <Card>
              <CardHeader title="Today's Queue" description={`${data.kpis.todayTotal} appointments in slot order, ${data.kpis.todayPending} pending`} />
              <CardBody className="space-y-3">
                {data.queue.length === 0 && <EmptyState icon={CalendarCheck} title="No patients scheduled today" description="New bookings will show up here automatically." className="py-8" />}
                {data.queue.map((appointment, index) => (
                  <div key={appointment.id} className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 p-3.5 transition-colors hover:border-brand-200">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-600">{index + 1}</span>
                    <Avatar name={appointment.patient.name} />
                    <button type="button" className="min-w-0 flex-1 text-left" onClick={() => actions.open('detail', appointment)}>
                      <p className="truncate font-semibold text-slate-900 hover:text-brand-700">{appointment.patient.name}</p>
                      <p className="truncate text-xs text-slate-500">
                        {formatTime(appointment.time)} &middot; {appointment.reason}
                      </p>
                    </button>
                    <StatusBadge status={appointment.status} map={APPOINTMENT_STATUS} />
                    <div className="flex w-full justify-end gap-2 sm:w-auto">
                      {appointment.status === 'CONFIRMED' && (
                        <>
                          <Button size="sm" leftIcon={<Check className="h-3.5 w-3.5" />} onClick={() => actions.open('complete', appointment)}>
                            Complete
                          </Button>
                          <Button size="sm" variant="outline" leftIcon={<UserX className="h-3.5 w-3.5" />} onClick={() => actions.open('no-show', appointment)}>
                            No-show
                          </Button>
                        </>
                      )}
                      {appointment.status === 'COMPLETED' && (
                        <Link to={`/appointments/${appointment.id}/prescription`} className={buttonClass({ size: 'sm', variant: appointment.prescriptionId ? 'outline' : 'primary' })}>
                          <ClipboardPlus className="h-3.5 w-3.5" />
                          {appointment.prescriptionId ? 'Edit Prescription' : 'Write Prescription'}
                        </Link>
                      )}
                    </div>
                  </div>
                ))}
                <Link to="/appointments" className={buttonClass({ variant: 'secondary', fullWidth: true })}>
                  View all appointments
                </Link>
              </CardBody>
            </Card>

            <div className="space-y-6">
              <Card>
                <CardHeader title="Appointments, last 7 days" />
                <CardBody>
                  <AppointmentsBarChart data={data.appointmentsLast7Days} highlightDate={data.today} />
                </CardBody>
              </Card>
              <Card>
                <CardBody className="flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-500">
                    <Star className="h-6 w-6 fill-amber-400" />
                  </span>
                  <div>
                    <p className="text-2xl font-bold text-slate-900">{data.kpis.ratingCount > 0 ? data.kpis.rating.toFixed(1) : 'New'}</p>
                    <p className="text-sm text-slate-500">
                      Patient rating from {data.kpis.ratingCount} reviews &middot; Fee {formatCurrency(data.kpis.consultationFee)}
                    </p>
                  </div>
                </CardBody>
              </Card>
            </div>
          </div>
        )}
      </Async>
      {actions.dialogs}
    </div>
  );
};

export default DoctorDashboard;
