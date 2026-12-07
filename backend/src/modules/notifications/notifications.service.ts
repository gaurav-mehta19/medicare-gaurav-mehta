import type { NotificationType } from '@prisma/client';
import { prisma, type Db } from '../../config/prisma';
import { ApiError } from '../../utils/ApiError';

type NotificationInput = {
  userId: number;
  type: NotificationType;
  title: string;
  message: string;
  link?: string;
};

export const notify = (db: Db, input: NotificationInput | NotificationInput[]) =>
  db.notification.createMany({ data: Array.isArray(input) ? input : [input] });

export const listNotifications = async (userId: number) => {
  const [items, unreadCount] = await Promise.all([
    prisma.notification.findMany({ where: { userId }, orderBy: { createdAt: 'desc' }, take: 20 }),
    prisma.notification.count({ where: { userId, isRead: false } }),
  ]);
  return { items, unreadCount };
};

export const markNotificationRead = async (userId: number, id: number) => {
  const { count } = await prisma.notification.updateMany({ where: { id, userId }, data: { isRead: true } });
  if (count === 0) throw ApiError.notFound('Notification');
};

export const markAllNotificationsRead = (userId: number) =>
  prisma.notification.updateMany({ where: { userId, isRead: false }, data: { isRead: true } });
