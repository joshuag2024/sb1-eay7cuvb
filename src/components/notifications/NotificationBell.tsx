import React from 'react';
import { Bell } from 'lucide-react';
import { useNotificationContext } from '../../contexts/NotificationContext';

interface NotificationBellProps {
  onClick: () => void;
}

export function NotificationBell({ onClick }: NotificationBellProps) {
  const { unreadCount } = useNotificationContext();
  
  return (
    <button 
      onClick={onClick}
      className="relative p-2 hover:bg-gray-100 rounded-full"
    >
      <Bell className="w-6 h-6 text-gray-600" />
      {unreadCount > 0 && (
        <span className="absolute top-0 right-0 inline-flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-red-500 rounded-full">
          {unreadCount > 99 ? '99+' : unreadCount}
        </span>
      )}
    </button>
  );
}