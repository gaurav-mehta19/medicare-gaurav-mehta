import { BadgeCheck, Briefcase, CalendarClock } from 'lucide-react';
import { Link } from 'react-router';
import { Avatar, buttonClass, Card, Rating } from '@/components/ui';
import { formatCurrency, formatSlot } from '@/lib/format';
import type { Doctor } from '@/types';

export const DoctorCard = ({ doctor }: { doctor: Doctor }) => {
  const next = doctor.nextAvailableSlot;
  const bookingLink = next ? `/doctors/${doctor.id}/book?date=${next.date}&time=${next.time}` : `/doctors/${doctor.id}/book`;

  return (
    <Card className="flex flex-col p-5 transition-shadow hover:shadow-lg">
      <div className="flex items-start gap-4">
        <Avatar name={doctor.name} size="lg" />
        <div className="min-w-0 flex-1">
          <h3 className="flex items-center gap-1.5 truncate text-base font-semibold text-slate-900">
            <span className="truncate">{doctor.name}</span>
            <BadgeCheck className="h-4 w-4 shrink-0 text-brand-600" aria-label="Verified doctor" />
          </h3>
          <p className="text-sm font-medium text-brand-700">{doctor.specialization}</p>
          <p className="mt-0.5 truncate text-xs text-slate-500">{doctor.qualifications}</p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-600">
        <span className="inline-flex items-center gap-1.5">
          <Briefcase className="h-4 w-4 text-slate-400" />
          {doctor.experienceYears} yrs exp
        </span>
        <Rating value={doctor.rating} count={doctor.ratingCount} />
      </div>

      <div className="mt-4 flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2.5 text-sm">
        <div>
          <p className="text-xs text-slate-500">Consultation</p>
          <p className="font-bold text-slate-900">{formatCurrency(doctor.consultationFee)}</p>
        </div>
        <div className="text-right">
          <p className="flex items-center justify-end gap-1 text-xs text-slate-500">
            <CalendarClock className="h-3.5 w-3.5" />
            Next slot
          </p>
          <p className={next ? 'font-semibold text-emerald-700' : 'font-medium text-slate-400'}>{next ? formatSlot(next.date, next.time) : 'No slots soon'}</p>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <Link to={bookingLink} className={buttonClass()}>
          Book Now
        </Link>
        <Link to={`/doctors/${doctor.id}`} className={buttonClass({ variant: 'outline' })}>
          View Profile
        </Link>
      </div>
    </Card>
  );
};
