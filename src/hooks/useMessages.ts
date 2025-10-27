import { useState, useEffect } from 'react';
import { UnifiedService } from '../services/unified/unifiedService';
import type { Message } from '../types/message';

export function useMessages(conversationId: string) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    const loadMessages = async () => {
      try {
        setLoading(true);
        const data = await UnifiedService.getMessages(conversationId);
        setMessages(data);
        setError(null);
        
        // Mark messages as read
        await UnifiedService.markAsRead(conversationId);
      } catch (err) {
        console.error('Failed to load messages:', err);
        setError('Failed to load messages');
      } finally {
        setLoading(false);
      }
    };

    if (conversationId) {
      loadMessages();
    }
  }, [conversationId]);

  const sendMessage = async (content: string, attachments?: File[]) => {
    if (!conversationId || !content.trim()) return;

    try {
      const newMessage = await UnifiedService.sendMessage(
        conversationId,
        content,
        attachments
      );
      
      setMessages(prev => [...prev, newMessage]);
      
      // Simulate response after a delay
      setTimeout(() => {
        const responseMessage: Message = {
          id: generateUUID(),
          conversationId,
          senderId: conversationId === '1' ? 'user-2' : 'user-3',
          recipientId: 'current-user',
          content: 'Thanks for your message! I\'ll get back to you soon.',
          status: 'delivered',
          createdAt: new Date()
        };
        
        setMessages(prev => [...prev, responseMessage]);
      }, 3000);
      
      return newMessage;
    } catch (err) {
      console.error('Failed to send message:', err);
      throw err;
    }
  };

  const broadcastTyping = () => {
    // Simulate typing indicator from other user
    setIsTyping(true);
    setTimeout(() => setIsTyping(false), 3000);
  };

  return {
    messages,
    loading,
    error,
    isTyping,
    sendMessage,
    broadcastTyping
  };
}

function generateUUID(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
}