import { z } from 'zod';

export const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
});

export const searchSchema = z.object({
  search: z.string().trim().max(100).optional(),
});

export const listQuerySchema = paginationSchema.extend(searchSchema.shape);

export type Pagination = z.infer<typeof paginationSchema>;

export type PageMeta = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrevious: boolean;
};

export const toSkipTake = ({ page, limit }: Pagination) => ({ skip: (page - 1) * limit, take: limit });

export const toPageMeta = (total: number, { page, limit }: Pagination): PageMeta => ({
  page,
  limit,
  total,
  totalPages: Math.max(1, Math.ceil(total / limit)),
  hasNext: page * limit < total,
  hasPrevious: page > 1,
});

export const paginateArray = <T>(items: T[], pagination: Pagination) => {
  const { skip, take } = toSkipTake(pagination);
  return { items: items.slice(skip, skip + take), meta: toPageMeta(items.length, pagination) };
};

export const contains = (value: string) => ({ contains: value, mode: 'insensitive' as const });
