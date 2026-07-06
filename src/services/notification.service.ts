import notificationsSeed from '@/data/notifications.json';
import { apiRequest, ApiError } from '@/services/api';
import type { AppNotification } from '@/types';

let notifications: AppNotification[] = notificationsSeed as AppNotification[];

export function getNotifications(): Promise<AppNotification[]> {
  return apiRequest(() =>
    [...notifications].sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))
  );
}

export function getUnreadCount(): Promise<number> {
  return apiRequest(() => notifications.filter((n) => !n.read).length, {
    delay: [100, 200],
  });
}

export function markAsRead(id: string): Promise<AppNotification> {
  return apiRequest(() => {
    const index = notifications.findIndex((n) => n.id === id);
    if (index === -1) throw new ApiError(`Notification ${id} not found`, 404);

    const updated = { ...notifications[index], read: true };
    notifications = [
      ...notifications.slice(0, index),
      updated,
      ...notifications.slice(index + 1),
    ];
    return updated;
  });
}

export function markAllAsRead(): Promise<{ updated: number }> {
  return apiRequest(() => {
    const unreadCount = notifications.filter((n) => !n.read).length;
    notifications = notifications.map((n) => ({ ...n, read: true }));
    return { updated: unreadCount };
  });
}
