import { Router } from 'express';
import { authenticate } from '../../middleware/auth';
import { authRateLimit } from '../../middleware/rateLimit';
import * as controller from './auth.controller';

export const authRoutes = Router();

authRoutes.post('/register', authRateLimit, controller.register);
authRoutes.post('/login', authRateLimit, controller.login);
authRoutes.post('/refresh', controller.refresh);
authRoutes.post('/logout', controller.logout);
authRoutes.get('/me', authenticate, controller.me);
