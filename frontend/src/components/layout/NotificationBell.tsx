import { useQuery } from '@tanstack/react-query';
import { Bell, CalendarDays, ClipboardList, FlaskConical, Info, ShoppingBag, type LucideIcon } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import { notificationApi, queryKeys } from '@/api';
import { Button, EmptyState, ErrorState, Spinner } from '@/components/ui';
import { useApiMutation } from '@/hooks/useApiMutation';
import { cn } from '@/lib/cn';
import { formatRelative } from '@/lib/format';
import type { AppNotification, NotificationType } from '@/types';

const icons: Record<NotificationType, LucideIcon> = {
  APPOINTMENT: CalendarDays,
  PRESCRIPTION: ClipboardList,
  ORDER: ShoppingBag,
  LAB: FlaskConical,
  SYSTEM: Info,
};

export const NotificationBell = () => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const feed = useQuery({ queryKey: queryKeys.notifications, queryFn: notificationApi.feed, refetchInterval: 30_000 });
  const markRead = useApiMutation(notificationApi.markRead, { invalidate: [queryKeys.notifications], successMessage: false, silentError: true });
  const markAllRead = useApiMutation(notificationApi.markAllRead, { invalidate: [queryKeys.notifications], successMessage: false });
  const unread = feed.data?.unreadCount ?? 0;

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open]);

  const openNotification = (notification: AppNotification) => {
    if (!notification.isRead) markRead.mutate(notification.id);
    setOpen(false);
    if (notification.link) navigate(notification.link);
  };

  return (
    <div ref={containerRef} className="relative">
      <Button variant="ghost" size="icon" onClick={() => setOpen((current) => !current)} aria-label={`Notifications, ${unread} unread`} aria-expanded={open} className="relative">
        <Bell className="h-5 w-5" />
        {unread > 0 && (
          <span className="absolute -top-0.5 -right-0.5 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white ring-2 ring-white">
            {unread > 9 ? '9+' : unread}
          </span>
        )}
      </Button>

      {open && (
        <div className="absolute right-0 z-40 mt-2 w-[min(22rem,calc(100vw-2rem))] animate-slide-up overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
          <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
            <p className="text-sm font-semibold text-slate-900">Notifications</p>
            {unread > 0 && (
              <button type="button" className="text-xs font-semibold text-brand-700 hover:underline" onClick={() => markAllRead.mutate()}>
                Mark all as read
              </button>
            )}
          </div>
          <div className="max-h-96 overflow-y-auto">
            {feed.isPending && (
              <div className="flex justify-center py-10">
                <Spinner />
              </div>
            )}
            {feed.isError && <ErrorState error={feed.error} onRetry={() => void feed.refetch()} className="py-8" />}
            {feed.data?.items.length === 0 && <EmptyState icon={Bell} title="You are all caught up" description="New updates will appear here." className="py-8" />}
            {feed.data?.items.map((notification) => {
              const Icon = icons[notification.type];
              return (
                <button
                  key={notification.id}
                  type="button"
                  onClick={() => openNotification(notification)}
                  className={cn('flex w-full gap-3 border-b border-slate-50 px-4 py-3 text-left transition-colors hover:bg-slate-50', !notification.isRead && 'bg-brand-50/50')}
                >
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-brand-700 ring-1 ring-slate-200">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                      {notification.title}
                      {!notification.isRead && <span className="h-1.5 w-1.5 rounded-full bg-brand-600" aria-label="Unread" />}
                    </span>
                    <span className="mt-0.5 block text-xs leading-relaxed text-slate-600">{notification.message}</span>
                    <span className="mt-1 block text-[11px] text-slate-400">{formatRelative(notification.createdAt)}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
