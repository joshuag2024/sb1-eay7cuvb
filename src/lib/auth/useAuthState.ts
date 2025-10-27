import { useState, useCallback } from 'react';
import type { User } from '../../types';
import type { AuthError } from './errors';

interface AuthState {
  user: User | null;
  isLoading: boolean;
  isOnboarded: boolean;
  error: AuthError | null;
}

export function useAuthState() {
  const [state, setState] = useState<AuthState>({
    user: null,
    isLoading: true,
    isOnboarded: false,
    error: null
  });

  const setUser = useCallback((user: User | null) => {
    setState(prev => ({ ...prev, user }));
  }, []);

  const setIsLoading = useCallback((isLoading: boolean) => {
    setState(prev => ({ ...prev, isLoading }));
  }, []);

  const setIsOnboarded = useCallback((isOnboarded: boolean) => {
    setState(prev => ({ ...prev, isOnboarded }));
  }, []);

  const setError = useCallback((error: AuthError | null) => {
    setState(prev => ({ ...prev, error }));
  }, []);

  return {
    ...state,
    setUser,
    setIsLoading,
    setIsOnboarded,
    setError
  };
}