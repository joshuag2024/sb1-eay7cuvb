export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  recipientId: string;
  content: string;
  attachments?: Array<{
    id: string;
    type: 'image' | 'document';
    url: string;
    name: string;
  }>;
  status: 'sent' | 'delivered' | 'read';
  createdAt: Date;
}

export interface Conversation {
  id: string;
  participants: string[];
  lastMessage?: Message;
  unreadCount: number;
  createdAt: Date;
  updatedAt: Date;
}