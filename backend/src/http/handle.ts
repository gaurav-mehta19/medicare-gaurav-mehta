import type { Request, RequestHandler, Response } from 'express';
import type { z } from 'zod';
import type { AuthUser } from '../types/auth';
import { ApiError } from '../utils/ApiError';
import type { PageMeta } from '../utils/pagination';

type Schemas = { body?: z.ZodType; query?: z.ZodType; params?: z.ZodType };

type Parsed<T> = T extends z.ZodType ? z.output<T> : undefined;

export type Context<S extends Schemas> = {
  body: Parsed<S['body']>;
  query: Parsed<S['query']>;
  params: Parsed<S['params']>;
  user: AuthUser;
  req: Request;
  res: Response;
};

export type HandlerResult = {
  status?: number;
  message?: string;
  data?: unknown;
  meta?: PageMeta;
};

const parse = (schema: z.ZodType | undefined, value: unknown) => {
  if (!schema) return undefined;
  const result = schema.safeParse(value ?? {});
  if (result.success) return result.data;
  throw ApiError.validation(
    result.error.issues.map((issue) => ({ field: issue.path.join('.') || 'request', message: issue.message })),
  );
};

export const handle =
  <S extends Schemas>(schemas: S, action: (context: Context<S>) => Promise<HandlerResult | void>): RequestHandler =>
  async (req, res) => {
    const context = {
      params: parse(schemas.params, req.params),
      query: parse(schemas.query, req.query),
      body: parse(schemas.body, req.body),
      user: req.user as AuthUser,
      req,
      res,
    } as Context<S>;

    const result = await action(context);
    if (!result || res.headersSent) return;

    res.status(result.status ?? 200).json({
      success: true,
      message: result.message,
      data: result.data ?? null,
      meta: result.meta,
    });
  };
