import { useState, useEffect, useCallback } from 'react';
import { UnifiedService } from '../services/unified/unifiedService';
import type { Notification } from '../types/notification';

export function useNotifications() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    // Load initial notifications
    const loadNotifications = async () => {
      const initialNotifications = await UnifiedService.getNotifications();
      setNotifications(initialNotifications);
      setUnreadCount(initialNotifications.filter(n => !n.read).length);
    };
    
    loadNotifications();
    
    // Set up mock notification generator
    const interval = setInterval(() => {
      const mockService = new MockNotificationService();
      mockService.onNotification((notification: Notification) => {
        setNotifications(prev => [notification, ...prev]);
        if (!notification.read) {
          setUnreadCount(prev => prev + 1);
        }
      });
    }, 30000); // Generate a notification every 30 seconds
    
    return () => clearInterval(interval);
  }, []);

  const markAsRead = useCallback((notificationId: string) => {
    UnifiedService.markNotificationAsRead(notificationId);
    
    setNotifications(prev =>
      prev.map(notification =>
        notification.id === notificationId
          ? { ...notification, read: true }
          : notification
      )
    );
    
    setUnreadCount(prev => Math.max(0, prev - 1));
  }, []);

  return {
    notifications,
    unreadCount,
    markAsRead
  };
}