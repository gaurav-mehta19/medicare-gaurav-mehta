import { Role } from '@prisma/client';
import { Router } from 'express';
import { authenticate, authorize } from '../../middleware/auth';
import * as controller from './prescriptions.controller';

export const prescriptionRoutes = Router();

const prescribers = authorize(Role.DOCTOR, Role.ADMIN);

prescriptionRoutes.use(authenticate);
prescriptionRoutes.get('/', controller.list);
prescriptionRoutes.post('/', prescribers, controller.create);
prescriptionRoutes.get('/:id', controller.getById);
prescriptionRoutes.put('/:id', prescribers, controller.update);
prescriptionRoutes.get('/:id/pdf', controller.downloadPdf);
