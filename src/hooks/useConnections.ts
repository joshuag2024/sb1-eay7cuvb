import { useState, useEffect } from 'react';
import type { Connection, ConnectionFilters } from '../types/connection';
import { UnifiedService } from '../services/unified/unifiedService';

export function useConnections(filters: ConnectionFilters = {}) {
  const [connections, setConnections] = useState<Connection[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchConnections() {
      try {
        setLoading(true);
        setError(null);
        
        const data = await UnifiedService.getConnections(filters);
        setConnections(data);
      } catch (err) {
        console.error('Failed to fetch connections:', err);
        setError('Failed to load connections. Please try again.');
      } finally {
        setLoading(false);
      }
    }

    fetchConnections();
  }, [filters]);

  const removeConnection = async (connectionId: string) => {
    try {
      await UnifiedService.removeConnection(connectionId);
      setConnections(prev => prev.filter(conn => conn.id !== connectionId));
    } catch (err) {
      console.error('Failed to remove connection:', err);
      throw new Error('Failed to remove connection');
    }
  };

  const updateLastInteraction = async (connectionId: string) => {
    try {
      await MockConnectionsService.updateLastInteraction(connectionId);
      setConnections(prev => prev.map(conn => 
        conn.id === connectionId
          ? { ...conn, lastInteractionAt: new Date() }
          : conn
      ));
    } catch (err) {
      console.error('Failed to update interaction:', err);
    }
  };

  return {
    connections,
    loading,
    error,
    removeConnection,
    updateLastInteraction
  };
}