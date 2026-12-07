import { Role } from '@prisma/client';
import { Router } from 'express';
import { authenticate, authorize } from '../../middleware/auth';
import * as reviews from '../reviews/reviews.controller';
import * as controller from './doctors.controller';

export const doctorRoutes = Router();

const viewers = authorize(Role.PATIENT, Role.ADMIN);
const adminOnly = authorize(Role.ADMIN);

doctorRoutes.use(authenticate);
doctorRoutes.get('/', viewers, controller.list);
doctorRoutes.post('/', adminOnly, controller.create);
doctorRoutes.get('/:id', viewers, controller.getById);
doctorRoutes.patch('/:id', adminOnly, controller.update);
doctorRoutes.patch('/:id/status', adminOnly, controller.setStatus);
doctorRoutes.get('/:id/slots', viewers, controller.slots);
doctorRoutes.get('/:id/availability', viewers, controller.availability);
doctorRoutes.get('/:id/reviews', viewers, reviews.listForDoctor);
