import type { Notification } from '../types/notification';

export function groupNotificationsByDate(notifications: Notification[]): Record<string, Notification[]> {
  return notifications.reduce((groups, notification) => {
    const date = notification.createdAt.toLocaleDateString();
    return {
      ...groups,
      [date]: [...(groups[date] || []), notification],
    };
  }, {} as Record<string, Notification[]>);
}

export function filterNotifications(
  notifications: Notification[],
  filters: { type?: string; read?: boolean }
): Notification[] {
  return notifications.filter((notification) => {
    if (filters.type && notification.type !== filters.type) return false;
    if (filters.read !== undefined && notification.read !== filters.read) return false;
    return true;
  });
}