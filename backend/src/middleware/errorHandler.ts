import { Prisma } from '@prisma/client';
import type { ErrorRequestHandler, RequestHandler } from 'express';
import { MulterError } from 'multer';
import { env } from '../config/env';
import { ApiError } from '../utils/ApiError';

const fromPrisma = (error: Prisma.PrismaClientKnownRequestError) => {
  if (error.code === 'P2002') return ApiError.conflict('A record with the same unique value already exists', 'DUPLICATE');
  if (error.code === 'P2025') return ApiError.notFound('Record');
  if (error.code === 'P2003') {
    return ApiError.conflict('This record is linked to other records and cannot be changed this way', 'REFERENCED');
  }
  return null;
};

const normalize = (error: unknown): ApiError => {
  if (error instanceof ApiError) return error;
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    const mapped = fromPrisma(error);
    if (mapped) return mapped;
  }
  if (error instanceof MulterError) {
    const message = error.code === 'LIMIT_FILE_SIZE' ? 'File is too large (max 5 MB)' : 'File upload failed';
    return ApiError.badRequest(message, 'UPLOAD_ERROR');
  }
  if (error instanceof SyntaxError && 'body' in error) {
    return ApiError.badRequest('Request body is not valid JSON', 'INVALID_JSON');
  }
  return new ApiError(500, 'INTERNAL_ERROR', 'Something went wrong on our side. Please try again.');
};

export const notFoundHandler: RequestHandler = (req) => {
  throw new ApiError(404, 'ROUTE_NOT_FOUND', `Route ${req.method} ${req.originalUrl} does not exist`);
};

export const errorHandler: ErrorRequestHandler = (error, req, res, _next) => {
  const apiError = normalize(error);

  if (apiError.status >= 500 && !env.isTest) {
    console.error(`[${req.requestId}] ${req.method} ${req.originalUrl}`, error);
  }

  res.status(apiError.status).json({
    success: false,
    status: apiError.status,
    code: apiError.code,
    message: apiError.message,
    errors: apiError.errors,
    timestamp: new Date().toISOString(),
    path: req.originalUrl,
    requestId: req.requestId,
  });
};
