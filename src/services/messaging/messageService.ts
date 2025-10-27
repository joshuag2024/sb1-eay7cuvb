import { supabase } from '../../lib/supabase';
import type { Message } from '../../types/message';

export class MessageService {
  static async getConversations(userId: string) {
    const { data, error } = await supabase
      .from('conversations')
      .select(`
        *,
        user1:user1_id (name, avatar_url),
        user2:user2_id (name, avatar_url),
        messages (
          id,
          content,
          sender_id,
          read,
          created_at
        )
      `)
      .or(`user1_id.eq.${userId},user2_id.eq.${userId}`)
      .order('updated_at', { ascending: false });

    if (error) throw error;
    return data;
  }

  static async getMessages(conversationId: string) {
    const { data, error } = await supabase
      .from('messages')
      .select(`
        *,
        sender:sender_id (name, avatar_url)
      `)
      .eq('conversation_id', conversationId)
      .order('created_at', { ascending: true });

    if (error) throw error;
    return data;
  }

  static async sendMessage(conversationId: string, senderId: string, content: string) {
    const { error: messageError } = await supabase
      .from('messages')
      .insert({
        conversation_id: conversationId,
        sender_id: senderId,
        content
      });

    if (messageError) throw messageError;

    const { error: conversationError } = await supabase
      .from('conversations')
      .update({ updated_at: new Date() })
      .eq('id', conversationId);

    if (conversationError) throw conversationError;
  }

  static async markAsRead(conversationId: string, userId: string) {
    const { error } = await supabase
      .from('messages')
      .update({ read: true })
      .eq('conversation_id', conversationId)
      .neq('sender_id', userId);

    if (error) throw error;
  }
}