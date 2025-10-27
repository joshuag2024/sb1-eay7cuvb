import { useState, useEffect, useCallback } from 'react';
import { apiClient } from '../services/api/apiClient';

interface UseApiOptions {
  immediate?: boolean;
  cacheTime?: number;
  dependencies?: any[];
}

export function useApi<T>(
  endpoint: string,
  options: RequestInit = {},
  apiOptions: UseApiOptions = {}
) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(apiOptions.immediate !== false);
  const [error, setError] = useState<string | null>(null);

  const execute = useCallback(async () => {
    setLoading(true);
    setError(null);

    const response = await apiClient.request<T>(
      endpoint,
      options,
      apiOptions.cacheTime ? { ttl: apiOptions.cacheTime } : undefined
    );

    setData(response.data);
    setError(response.error);
    setLoading(false);

    return response;
  }, [endpoint, JSON.stringify(options), apiOptions.cacheTime]);

  useEffect(() => {
    if (apiOptions.immediate !== false) {
      execute();
    }
  }, apiOptions.dependencies || [execute]);

  const refetch = useCallback(() => execute(), [execute]);

  return {
    data,
    loading,
    error,
    execute,
    refetch
  };
}