import { useState, useEffect, useCallback } from 'react';
import { UnifiedService } from '../services/unified/unifiedService';
import { useApiCache } from './useApiCache';

// Unified hook for data fetching with caching and error handling
export function useUnifiedData<T>(
  serviceMethod: () => Promise<T>,
  dependencies: any[] = [],
  options: {
    immediate?: boolean;
    cacheKey?: string;
    cacheTTL?: number;
  } = {}
) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(options.immediate !== false);
  const [error, setError] = useState<string | null>(null);
  const cache = useApiCache<T>({ ttl: options.cacheTTL });

  const { immediate = true, cacheKey, cacheTTL = 5 * 60 * 1000 } = options;

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      // Check cache first
      if (cacheKey) {
        const cached = cache.get(cacheKey);
        if (cached) {
          setData(cached);
          setLoading(false);
          return cached;
        }
      }

      const result = await serviceMethod();
      setData(result);

      // Cache the result
      if (cacheKey) {
        cache.set(cacheKey, result, cacheTTL);
      }

      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred';
      setError(errorMessage);
      console.error('Data fetch error:', err);
    } finally {
      setLoading(false);
    }
  }, [...dependencies, cache]);

  useEffect(() => {
    if (immediate) {
      fetchData();
    }
  }, [fetchData, immediate]);

  const refetch = useCallback(() => {
    return fetchData();
  }, [fetchData]);

  const mutate = useCallback((newData: T | ((prev: T | null) => T)) => {
    setData(prev => typeof newData === 'function' ? (newData as any)(prev) : newData);
    // Update cache if we have a cache key
    if (cacheKey) {
      const updatedData = typeof newData === 'function' ? (newData as any)(data) : newData;
      cache.set(cacheKey, updatedData, cacheTTL);
    }
  }, []);

  return {
    data,
    loading,
    error,
    refetch,
    mutate
  };
}


// Specific hooks using the unified service
export function useDeals(filters?: any) {
  return useUnifiedData(
    () => UnifiedService.getDeals(filters),
    [filters],
    { cacheKey: `deals-${JSON.stringify(filters)}` }
  );
}

export function useConnections(filters: any = {}) {
  return useUnifiedData(
    () => UnifiedService.getConnections(filters),
    [filters],
    { cacheKey: `connections-${JSON.stringify(filters)}` }
  );
}

export function useConversations() {
  return useUnifiedData(
    () => UnifiedService.getConversations(),
    [],
    { cacheKey: 'conversations' }
  );
}

export function useNotifications() {
  return useUnifiedData(
    () => UnifiedService.getNotifications(),
    [],
    { cacheKey: 'notifications', cacheTTL: 30000 } // 30 second cache
  );
}

export function usePublicRecords(params: PublicRecordSearchParams) {
  return useUnifiedData(
    () => UnifiedService.searchPublicRecords(params),
    [params],
    { cacheKey: `public-records-${JSON.stringify(params)}` }
  );
}