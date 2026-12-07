import { CalendarDays, Download, Package, ShoppingBag, Stethoscope, Users, type LucideIcon } from 'lucide-react';
import { useState } from 'react';
import { dashboardApi } from '@/api';
import { Button, Card, CardBody, Input, PageHeader } from '@/components/ui';
import { useDownload } from '@/hooks/useDownload';
import type { ReportType } from '@/types';

const reports: { type: ReportType; title: string; description: string; icon: LucideIcon; dated: boolean }[] = [
  { type: 'appointments', title: 'Appointments', description: 'Every appointment with patient, doctor, slot, status and fee.', icon: CalendarDays, dated: true },
  { type: 'orders', title: 'Pharmacy orders', description: 'Medicine orders with items, totals and fulfilment status.', icon: ShoppingBag, dated: true },
  { type: 'patients', title: 'Patients', description: 'Registered patients with contact details and account status.', icon: Users, dated: true },
  { type: 'doctors', title: 'Doctors', description: 'Doctor directory with specialization, fee, rating and status.', icon: Stethoscope, dated: false },
  { type: 'medicines', title: 'Medicine stock', description: 'Current inventory with price, stock, expiry and alerts.', icon: Package, dated: false },
];

const ReportsPage = () => {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const { download, isDownloading } = useDownload();
  const rangeInvalid = from !== '' && to !== '' && from > to;

  return (
    <>
      <PageHeader title="Reports" description="Export live hospital data as CSV for audits and offline analysis." />
      <Card className="mb-6">
        <CardBody className="flex flex-col gap-4 sm:flex-row sm:items-end">
          <Input label="From" type="date" value={from} max={to || undefined} onChange={(event) => setFrom(event.target.value)} error={rangeInvalid ? 'From date cannot be after To date' : undefined} wrapperClassName="sm:w-48" />
          <Input label="To" type="date" value={to} min={from || undefined} onChange={(event) => setTo(event.target.value)} wrapperClassName="sm:w-48" />
          <Button
            variant="ghost"
            disabled={!from && !to}
            onClick={() => {
              setFrom('');
              setTo('');
            }}
          >
            Clear range
          </Button>
          <p className="text-xs text-slate-500 sm:ml-auto sm:max-w-xs sm:text-right">The date range applies to appointments, orders and patient registrations. Leave it empty to export everything.</p>
        </CardBody>
      </Card>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {reports.map((report) => (
          <Card key={report.type} className="flex flex-col p-5">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
              <report.icon className="h-5 w-5" />
            </span>
            <h3 className="mt-4 font-semibold text-slate-900">{report.title}</h3>
            <p className="mt-1 flex-1 text-sm text-slate-500">{report.description}</p>
            <Button
              className="mt-4"
              variant="outline"
              leftIcon={<Download className="h-4 w-4" />}
              disabled={report.dated && rangeInvalid}
              loading={isDownloading(report.type)}
              onClick={() => download(report.type, () => dashboardApi.exportReport(report.type, report.dated ? from || undefined : undefined, report.dated ? to || undefined : undefined))}
            >
              Export CSV
            </Button>
          </Card>
        ))}
      </div>
    </>
  );
};

export default ReportsPage;
