import { Router } from 'express';
import { authenticate } from '../../middleware/auth';
import * as controller from './notifications.controller';

export const notificationRoutes = Router();

notificationRoutes.use(authenticate);
notificationRoutes.get('/', controller.list);
notificationRoutes.patch('/read-all', controller.markAllRead);
notificationRoutes.patch('/:id/read', controller.markRead);
