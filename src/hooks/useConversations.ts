import { useState, useEffect } from 'react';
import { UnifiedService } from '../services/unified/unifiedService';
import type { Conversation } from '../types/message';

export function useConversations() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Simulate API call
    const loadConversations = async () => {
      try {
        setLoading(true);
        const data = await UnifiedService.getConversations();
        setConversations(data);
        setError(null);
      } catch (err) {
        console.error('Failed to load conversations:', err);
        setError('Failed to load conversations');
      } finally {
        setLoading(false);
      }
    };

    loadConversations();
  }, []);

  return { conversations, loading, error };
}