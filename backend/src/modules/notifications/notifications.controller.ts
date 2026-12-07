import { handle } from '../../http/handle';
import { idParamSchema } from '../../utils/schemas';
import * as service from './notifications.service';

export const list = handle({}, async ({ user }) => ({ data: await service.listNotifications(user.id) }));

export const markRead = handle({ params: idParamSchema }, async ({ user, params }) => {
  await service.markNotificationRead(user.id, params.id);
  return { message: 'Notification marked as read' };
});

export const markAllRead = handle({}, async ({ user }) => {
  await service.markAllNotificationsRead(user.id);
  return { message: 'All notifications marked as read' };
});
