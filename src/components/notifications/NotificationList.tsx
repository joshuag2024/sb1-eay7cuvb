import React from 'react';
import { MessageSquare, Heart, UserPlus, DollarSign } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import type { Notification } from '../../types/notification';

const NOTIFICATION_ICONS = {
  message: MessageSquare,
  like: Heart,
  match: UserPlus,
  deal: DollarSign,
};

interface NotificationListProps {
  notifications: Notification[];
  onNotificationClick: (notification: Notification) => void;
}

export function NotificationList({ notifications, onNotificationClick }: NotificationListProps) {
  return (
    <div className="w-80 max-h-[32rem] overflow-y-auto bg-white rounded-lg shadow-lg border">
      <div className="p-4 border-b">
        <h3 className="font-semibold">Notifications</h3>
      </div>
      <div className="divide-y">
        {notifications.map((notification) => {
          const Icon = NOTIFICATION_ICONS[notification.type];
          return (
            <button
              key={notification.id}
              onClick={() => onNotificationClick(notification)}
              className={`w-full p-4 text-left hover:bg-gray-50 flex items-start gap-3 ${
                !notification.read ? 'bg-blue-50' : ''
              }`}
            >
              <Icon className="w-5 h-5 text-blue-600 mt-1" />
              <div className="flex-1">
                <p className="text-sm">{notification.message}</p>
                <span className="text-xs text-gray-500">
                  {formatDistanceToNow(notification.createdAt, { addSuffix: true })}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}