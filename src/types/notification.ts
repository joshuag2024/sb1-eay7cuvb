export type NotificationType = 'message' | 'like' | 'match' | 'deal';

export interface Notification {
  id: string;
  type: NotificationType;
  message: string;
  read: boolean;
  createdAt: Date;
  data?: {
    dealId?: string;
    userId?: string;
    messageId?: string;
  };
}