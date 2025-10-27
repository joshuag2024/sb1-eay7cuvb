import { useState, useCallback, useRef } from 'react';

interface CacheEntry<T> {
  data: T;
  timestamp: number;
  ttl: number;
}

interface CacheOptions {
  ttl?: number; // Time to live in milliseconds
  maxSize?: number; // Maximum cache size
}

export function useApiCache<T>(options: CacheOptions = {}) {
  const { ttl = 5 * 60 * 1000, maxSize = 100 } = options; // Default 5 minutes TTL
  const cache = useRef(new Map<string, CacheEntry<T>>());
  const [cacheSize, setCacheSize] = useState(0);

  const get = useCallback((key: string): T | null => {
    const entry = cache.current.get(key);
    
    if (!entry) return null;
    
    // Check if entry has expired
    if (Date.now() - entry.timestamp > entry.ttl) {
      cache.current.delete(key);
      setCacheSize(cache.current.size);
      return null;
    }
    
    return entry.data;
  }, []);

  const set = useCallback((key: string, data: T, customTtl?: number): void => {
    // Remove oldest entries if cache is full
    if (cache.current.size >= maxSize) {
      const oldestKey = cache.current.keys().next().value;
      cache.current.delete(oldestKey);
    }

    cache.current.set(key, {
      data,
      timestamp: Date.now(),
      ttl: customTtl || ttl
    });
    
    setCacheSize(cache.current.size);
  }, [ttl, maxSize]);

  const remove = useCallback((key: string): void => {
    cache.current.delete(key);
    setCacheSize(cache.current.size);
  }, []);

  const clear = useCallback((): void => {
    cache.current.clear();
    setCacheSize(0);
  }, []);

  const has = useCallback((key: string): boolean => {
    const entry = cache.current.get(key);
    if (!entry) return false;
    
    // Check if entry has expired
    if (Date.now() - entry.timestamp > entry.ttl) {
      cache.current.delete(key);
      setCacheSize(cache.current.size);
      return false;
    }
    
    return true;
  }, []);

  return {
    get,
    set,
    remove,
    clear,
    has,
    size: cacheSize
  };
}