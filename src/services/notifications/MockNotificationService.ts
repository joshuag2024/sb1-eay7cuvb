import type { Notification } from '../../types/notification';

export class MockNotificationService {
  private callbacks: ((notification: Notification) => void)[] = [];
  private mockNotifications: Notification[] = [
    {
      id: '1',
      type: 'message',
      message: 'New message from John Doe',
      read: false,
      createdAt: new Date(),
      data: { userId: 'user1' }
    }
  ];

  constructor() {
    // Simulate periodic notifications
    setInterval(() => {
      this.sendMockNotification();
    }, 30000);
  }

  onNotification(callback: (notification: Notification) => void): void {
    this.callbacks.push(callback);
  }

  private sendMockNotification(): void {
    const notification = this.mockNotifications[
      Math.floor(Math.random() * this.mockNotifications.length)
    ];
    this.callbacks.forEach(callback => callback({
      ...notification,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date()
    }));
  }

  disconnect(): void {
    this.callbacks = [];
  }
}