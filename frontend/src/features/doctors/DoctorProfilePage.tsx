import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { ArrowLeft, BadgeCheck, Briefcase, CalendarClock, GraduationCap, IndianRupee, MessageSquare } from 'lucide-react';
import { useState } from 'react';
import { Link, useParams } from 'react-router';
import { doctorApi, queryKeys } from '@/api';
import { Async, Avatar, Badge, buttonClass, Card, CardBody, CardHeader, EmptyState, ErrorState, Pagination, Rating, Skeleton } from '@/components/ui';
import { DAYS } from '@/lib/constants';
import { formatCurrency, formatDate, formatSlot, formatTime } from '@/lib/format';
import type { Doctor } from '@/types';

const Reviews = ({ doctorId }: { doctorId: number }) => {
  const [page, setPage] = useState(1);
  const reviews = useQuery({
    queryKey: [...queryKeys.doctor(doctorId), 'reviews', page],
    queryFn: () => doctorApi.reviews(doctorId, page),
    placeholderData: keepPreviousData,
  });

  if (reviews.isPending) return <Skeleton className="h-40" />;
  if (reviews.isError) return <ErrorState error={reviews.error} onRetry={() => void reviews.refetch()} />;
  if (reviews.data.items.length === 0) return <EmptyState icon={MessageSquare} title="No reviews yet" description="Reviews appear after patients complete a visit." className="py-8" />;

  return (
    <div className="space-y-4">
      {reviews.data.items.map((review) => (
        <article key={review.id} className="flex gap-3 border-b border-slate-100 pb-4 last:border-0 last:pb-0">
          <Avatar name={review.patientName} size="sm" />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-semibold text-slate-900">{review.patientName}</p>
              <span className="text-xs text-slate-400">{formatDate(review.createdAt)}</span>
            </div>
            <Rating value={review.rating} />
            {review.comment && <p className="mt-1 text-sm text-slate-600">{review.comment}</p>}
          </div>
        </article>
      ))}
      <Pagination meta={reviews.data.meta} onPageChange={setPage} />
    </div>
  );
};

const ProfileView = ({ doctor }: { doctor: Doctor }) => {
  const next = doctor.nextAvailableSlot;
  const facts = [
    { icon: Briefcase, label: 'Experience', value: `${doctor.experienceYears} years` },
    { icon: IndianRupee, label: 'Consultation fee', value: formatCurrency(doctor.consultationFee) },
    { icon: CalendarClock, label: 'Next available', value: next ? formatSlot(next.date, next.time) : 'No slots soon' },
    { icon: GraduationCap, label: 'Qualifications', value: doctor.qualifications },
  ];

  return (
    <div className="space-y-6">
      <Card className="overflow-hidden">
        <div className="h-24 bg-gradient-to-r from-brand-800 to-brand-500" aria-hidden />
        <CardBody className="-mt-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex items-end gap-4">
              <Avatar name={doctor.name} size="xl" className="ring-4 ring-white" />
              <div className="pb-1">
                <h1 className="flex items-center gap-2 text-2xl font-bold tracking-tight text-slate-900">
                  {doctor.name}
                  <BadgeCheck className="h-5 w-5 text-brand-600" aria-label="Verified doctor" />
                </h1>
                <p className="font-medium text-brand-700">{doctor.specialization} &middot; {doctor.department}</p>
                <div className="mt-1 flex flex-wrap items-center gap-3">
                  <Rating value={doctor.rating} count={doctor.ratingCount} />
                  {!doctor.isActive && <Badge tone="red">Not accepting appointments</Badge>}
                </div>
              </div>
            </div>
            {doctor.isActive && (
              <Link to={`/doctors/${doctor.id}/book`} className={buttonClass({ size: 'lg' })}>
                Book Appointment
              </Link>
            )}
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {facts.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-brand-700 ring-1 ring-slate-200">
                  <Icon className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-slate-500">{label}</p>
                  <p className="truncate text-sm font-semibold text-slate-900">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </CardBody>
      </Card>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div className="space-y-6">
          <Card>
            <CardHeader title="About" />
            <CardBody>
              <p className="text-sm leading-relaxed text-slate-600">{doctor.bio || 'This doctor has not added a bio yet.'}</p>
            </CardBody>
          </Card>
          <Card>
            <CardHeader title="Patient reviews" description={doctor.ratingCount > 0 ? `${doctor.ratingCount} verified review${doctor.ratingCount === 1 ? '' : 's'}` : undefined} />
            <CardBody>
              <Reviews doctorId={doctor.id} />
            </CardBody>
          </Card>
        </div>

        <Card className="h-fit">
          <CardHeader title="Consultation timings" description={`${doctor.timings.slotMinutes} minute slots`} />
          <CardBody>
            <ul className="divide-y divide-slate-100 text-sm">
              {DAYS.map((day) => {
                const sessions = doctor.timings.days[day.key];
                return (
                  <li key={day.key} className="flex items-start justify-between gap-4 py-2.5">
                    <span className="font-medium text-slate-700">{day.label}</span>
                    {sessions.length === 0 ? (
                      <Badge tone="slate">Weekly off</Badge>
                    ) : (
                      <span className="text-right text-slate-600">
                        {sessions.map((session) => (
                          <span key={session.start} className="block">
                            {formatTime(session.start)} - {formatTime(session.end)}
                          </span>
                        ))}
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </CardBody>
        </Card>
      </div>
    </div>
  );
};

const DoctorProfilePage = () => {
  const doctorId = Number(useParams().doctorId);
  const doctor = useQuery({ queryKey: queryKeys.doctor(doctorId), queryFn: () => doctorApi.get(doctorId), enabled: Number.isInteger(doctorId) });

  return (
    <>
      <Link to="/doctors" className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-800">
        <ArrowLeft className="h-4 w-4" />
        Back to all doctors
      </Link>
      <Async query={doctor}>{(data) => <ProfileView doctor={data} />}</Async>
    </>
  );
};

export default DoctorProfilePage;
