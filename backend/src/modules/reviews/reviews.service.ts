import { AppointmentStatus } from '@prisma/client';
import { prisma, type Db } from '../../config/prisma';
import { requirePatientId } from '../../middleware/auth';
import type { AuthUser } from '../../types/auth';
import { ApiError } from '../../utils/ApiError';
import { toPageMeta, toSkipTake, type Pagination } from '../../utils/pagination';

export const refreshDoctorRating = async (db: Db, doctorId: number) => {
  const stats = await db.review.aggregate({ where: { doctorId }, _avg: { rating: true }, _count: true });
  await db.doctor.update({
    where: { id: doctorId },
    data: { rating: Math.round((stats._avg.rating ?? 0) * 10) / 10, ratingCount: stats._count },
  });
};

export const listDoctorReviews = async (doctorId: number, pagination: Pagination) => {
  const where = { doctorId };
  const [total, reviews] = await Promise.all([
    prisma.review.count({ where }),
    prisma.review.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      include: { patient: { select: { user: { select: { name: true } } } } },
      ...toSkipTake(pagination),
    }),
  ]);

  return {
    items: reviews.map((review) => ({
      id: review.id,
      rating: review.rating,
      comment: review.comment,
      createdAt: review.createdAt,
      patientName: review.patient.user.name,
    })),
    meta: toPageMeta(total, pagination),
  };
};

export const createReview = async (appointmentId: number, input: { rating: number; comment: string }, user: AuthUser) => {
  const patientId = requirePatientId(user);
  const appointment = await prisma.appointment.findUnique({
    where: { id: appointmentId },
    select: { patientId: true, doctorId: true, status: true, review: { select: { id: true } } },
  });

  if (!appointment) throw ApiError.notFound('Appointment');
  if (appointment.patientId !== patientId) throw ApiError.forbidden('You can only review your own visits');
  if (appointment.status !== AppointmentStatus.COMPLETED) {
    throw ApiError.badRequest('Only completed visits can be reviewed', 'VISIT_NOT_COMPLETED');
  }
  if (appointment.review) throw ApiError.conflict('You have already reviewed this visit', 'ALREADY_REVIEWED');

  return prisma.$transaction(async (tx) => {
    const review = await tx.review.create({
      data: { appointmentId, patientId, doctorId: appointment.doctorId, rating: input.rating, comment: input.comment },
    });
    await refreshDoctorRating(tx, appointment.doctorId);
    return { id: review.id, rating: review.rating, comment: review.comment, createdAt: review.createdAt };
  });
};
