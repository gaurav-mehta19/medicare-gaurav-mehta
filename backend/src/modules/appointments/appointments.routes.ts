import { Role } from '@prisma/client';
import { Router } from 'express';
import { authenticate, authorize } from '../../middleware/auth';
import * as reviews from '../reviews/reviews.controller';
import * as controller from './appointments.controller';

export const appointmentRoutes = Router();

const participants = authorize(Role.PATIENT, Role.DOCTOR, Role.ADMIN);
const bookers = authorize(Role.PATIENT, Role.ADMIN);
const clinicians = authorize(Role.DOCTOR, Role.ADMIN);

appointmentRoutes.use(authenticate);
appointmentRoutes.get('/', participants, controller.list);
appointmentRoutes.post('/', bookers, controller.book);
appointmentRoutes.get('/queue', authorize(Role.DOCTOR), controller.queue);
appointmentRoutes.get('/:id', participants, controller.getById);
appointmentRoutes.patch('/:id/cancel', bookers, controller.cancel);
appointmentRoutes.patch('/:id/reschedule', bookers, controller.reschedule);
appointmentRoutes.patch('/:id/status', clinicians, controller.updateStatus);
appointmentRoutes.post('/:id/review', authorize(Role.PATIENT), reviews.create);
