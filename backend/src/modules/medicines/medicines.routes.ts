import { Role } from '@prisma/client';
import { Router } from 'express';
import { authenticate, authorize } from '../../middleware/auth';
import * as controller from './medicines.controller';

export const medicineRoutes = Router();

const staff = authorize(Role.PHARMACIST, Role.ADMIN);

medicineRoutes.use(authenticate);
medicineRoutes.get('/', controller.list);
medicineRoutes.get('/categories', controller.categories);
medicineRoutes.get('/alerts', staff, controller.alerts);
medicineRoutes.post('/', staff, controller.create);
medicineRoutes.get('/:id', controller.getById);
medicineRoutes.patch('/:id', staff, controller.update);
medicineRoutes.delete('/:id', staff, controller.archive);
