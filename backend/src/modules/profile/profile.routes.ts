import { Router } from 'express';
import { handle } from '../../http/handle';
import { authenticate } from '../../middleware/auth';
import * as service from './profile.service';

export const profileRoutes = Router();

profileRoutes.use(authenticate);

profileRoutes.get(
  '/',
  handle({}, async ({ user }) => ({ data: await service.getProfile(user) })),
);

profileRoutes.patch(
  '/',
  handle({}, async ({ user, req }) => ({
    message: 'Profile updated successfully',
    data: await service.updateProfile(user, req.body),
  })),
);

profileRoutes.post(
  '/change-password',
  handle({ body: service.changePasswordSchema }, async ({ user, body }) => {
    await service.changePassword(user, body);
    return { message: 'Password changed. Please sign in with your new password.' };
  }),
);
