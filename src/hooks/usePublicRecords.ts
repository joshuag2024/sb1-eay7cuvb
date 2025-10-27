import { useState, useEffect, useCallback } from 'react';
import { UnifiedService } from '../services/unified/unifiedService';
import type { 
  PublicRecord, 
  PublicRecordSearchParams, 
  UserAlert, 
  RecordAlert 
} from '../types/publicRecords';

export function usePublicRecords(initialParams?: PublicRecordSearchParams) {
  const [records, setRecords] = useState<PublicRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [page, setPage] = useState(1);

  const searchRecords = useCallback(async (params: PublicRecordSearchParams) => {
    try {
      setLoading(true);
      setError(null);
      
      const result = await UnifiedService.searchPublicRecords({
        ...params,
        page: params.page || 1
      });
      
      if (params.page === 1) {
        setRecords(result.records);
      } else {
        setRecords(prev => [...prev, ...result.records]);
      }
      
      setTotal(result.total);
      setHasMore(result.hasMore);
      setPage(params.page || 1);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to search records');
    } finally {
      setLoading(false);
    }
  }, []);

  const loadMore = useCallback(() => {
    if (hasMore && !loading && initialParams) {
      searchRecords({ ...initialParams, page: page + 1 });
    }
  }, [hasMore, loading, page, initialParams, searchRecords]);

  const refresh = useCallback(() => {
    if (initialParams) {
      searchRecords({ ...initialParams, page: 1 });
    }
  }, [initialParams, searchRecords]);

  // Initial load
  useEffect(() => {
    if (initialParams) {
      searchRecords(initialParams);
    }
  }, [initialParams, searchRecords]);

  return {
    records,
    loading,
    error,
    total,
    hasMore,
    page,
    searchRecords,
    loadMore,
    refresh
  };
}

export function useUserAlerts(userId: string) {
  const [alerts, setAlerts] = useState<UserAlert[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadAlerts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await UnifiedService.getUserAlerts(userId);
      setAlerts(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load alerts');
    } finally {
      setLoading(false);
    }
  }, [userId]);

  const createAlert = useCallback(async (alertData: Omit<UserAlert, 'id' | 'userId' | 'createdAt' | 'updatedAt'>) => {
    try {
      const newAlert = await UnifiedService.createUserAlert(userId, alertData);
      setAlerts(prev => [newAlert, ...prev]);
      return newAlert;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create alert');
      throw err;
    }
  }, [userId]);

  const updateAlert = useCallback(async (alertId: string, updates: Partial<UserAlert>) => {
    try {
      const updatedAlert = await UnifiedService.updateUserAlert(alertId, updates);
      setAlerts(prev => prev.map(alert => 
        alert.id === alertId ? updatedAlert : alert
      ));
      return updatedAlert;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update alert');
      throw err;
    }
  }, []);

  const deleteAlert = useCallback(async (alertId: string) => {
    try {
      await UnifiedService.deleteUserAlert(alertId);
      setAlerts(prev => prev.filter(alert => alert.id !== alertId));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete alert');
      throw err;
    }
  }, []);

  useEffect(() => {
    if (userId) {
      loadAlerts();
    }
  }, [userId, loadAlerts]);

  return {
    alerts,
    loading,
    error,
    createAlert,
    updateAlert,
    deleteAlert,
    refresh: loadAlerts
  };
}

export function useRecordAlerts(userId: string) {
  const [alerts, setAlerts] = useState<RecordAlert[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [unreadCount, setUnreadCount] = useState(0);

  const loadAlerts = useCallback(async (status?: string) => {
    try {
      setLoading(true);
      setError(null);
      const data = await UnifiedService.getUserRecordAlerts(userId, status);
      setAlerts(data);
      setUnreadCount(data.filter(alert => alert.status === 'pending' || alert.status === 'sent').length);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load record alerts');
    } finally {
      setLoading(false);
    }
  }, [userId]);

  const markAsRead = useCallback(async (alertId: string) => {
    try {
      await UnifiedService.markAlertAsRead(alertId);
      setAlerts(prev => prev.map(alert => 
        alert.id === alertId 
          ? { ...alert, status: 'read' as const, readAt: new Date() }
          : alert
      ));
      setUnreadCount(prev => Math.max(0, prev - 1));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to mark alert as read');
    }
  }, []);

  const dismiss = useCallback(async (alertId: string) => {
    try {
      await UnifiedService.dismissAlert(alertId);
      setAlerts(prev => prev.map(alert => 
        alert.id === alertId 
          ? { ...alert, status: 'dismissed' as const, dismissedAt: new Date() }
          : alert
      ));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to dismiss alert');
    }
  }, []);

  useEffect(() => {
    if (userId) {
      loadAlerts();
    }
  }, [userId, loadAlerts]);

  return {
    alerts,
    loading,
    error,
    unreadCount,
    loadAlerts,
    markAsRead,
    dismiss,
    refresh: () => loadAlerts()
  };
}

export function usePropertyTimeline(propertyId: string) {
  const [timeline, setTimeline] = useState<PublicRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadTimeline = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await UnifiedService.getPropertyTimeline(propertyId);
      setTimeline(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load property timeline');
    } finally {
      setLoading(false);
    }
  }, [propertyId]);

  useEffect(() => {
    if (propertyId) {
      loadTimeline();
    }
  }, [propertyId, loadTimeline]);

  return {
    timeline,
    loading,
    error,
    refresh: loadTimeline
  };
}