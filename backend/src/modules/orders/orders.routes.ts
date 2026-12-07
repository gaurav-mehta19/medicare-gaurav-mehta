import { Role } from '@prisma/client';
import { Router } from 'express';
import { authenticate, authorize } from '../../middleware/auth';
import * as controller from './orders.controller';

export const orderRoutes = Router();

const orderViewers = authorize(Role.PATIENT, Role.PHARMACIST, Role.ADMIN);

orderRoutes.use(authenticate, orderViewers);
orderRoutes.get('/', controller.list);
orderRoutes.post('/', authorize(Role.PATIENT), controller.create);
orderRoutes.get('/:id', controller.getById);
orderRoutes.patch('/:id/status', controller.updateStatus);
