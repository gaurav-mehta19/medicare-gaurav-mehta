import { Role } from '@prisma/client';
import { Router } from 'express';
import { handle } from '../../http/handle';
import { authenticate, authorize } from '../../middleware/auth';
import { buildExport, exportQuerySchema } from './reports.service';

export const reportRoutes = Router();

reportRoutes.get(
  '/export',
  authenticate,
  authorize(Role.ADMIN),
  handle({ query: exportQuerySchema }, async ({ query, res }) => {
    const report = await buildExport(query);
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="${report.filename}"`);
    res.setHeader('X-Row-Count', String(report.rowCount));
    res.send(report.content);
  }),
);
