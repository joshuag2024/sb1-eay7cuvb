import { WebSocketService } from '../websocket/WebSocketService';
import type { Notification } from '../../types/notification';

export class NotificationService {
  private readonly wsService: WebSocketService;

  constructor(wsUrl: string) {
    this.wsService = new WebSocketService(wsUrl);
    this.setupWebSocket();
  }

  private setupWebSocket(): void {
    this.wsService.on('message', (data) => {
      if (data.type === 'notification') {
        this.handleNotification(data.payload);
      }
    });

    this.wsService.connect();
  }

  private handleNotification(notification: Notification): void {
    // Dispatch to notification store or callback
    this.onNotification?.(notification);
  }

  onNotification?: (notification: Notification) => void;

  markAsRead(notificationId: string): void {
    this.wsService.send({
      type: 'markAsRead',
      payload: { notificationId }
    });
  }

  disconnect(): void {
    this.wsService.disconnect();
  }
}