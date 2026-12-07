import { z } from 'zod';
import { handle } from '../../http/handle';
import { paginationSchema } from '../../utils/pagination';
import { idParamSchema } from '../../utils/schemas';
import * as service from './reviews.service';

const reviewSchema = z.object({
  rating: z.coerce
    .number({ error: 'Rating is required' })
    .int('Rating must be a whole number')
    .min(1, 'Rating must be between 1 and 5')
    .max(5, 'Rating must be between 1 and 5'),
  comment: z.string().trim().max(500, 'Comment must be at most 500 characters').default(''),
});

export const listForDoctor = handle({ params: idParamSchema, query: paginationSchema }, async ({ params, query }) => {
  const { items, meta } = await service.listDoctorReviews(params.id, query);
  return { data: items, meta };
});

export const create = handle({ params: idParamSchema, body: reviewSchema }, async ({ params, body, user }) => ({
  status: 201,
  message: 'Thank you for your review',
  data: await service.createReview(params.id, body, user),
}));
