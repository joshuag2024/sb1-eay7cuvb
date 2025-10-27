import { useState, useCallback } from 'react';

export function useUI() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleError = useCallback((err: unknown) => {
    const message = err instanceof Error ? err.message : 'An error occurred';
    setError(message);
    setTimeout(() => setError(null), 5000); // Clear error after 5s
  }, []);

  const startLoading = useCallback(() => setIsLoading(true), []);
  const stopLoading = useCallback(() => setIsLoading(false), []);

  return {
    isLoading,
    error,
    handleError,
    startLoading,
    stopLoading,
    setError
  };
}