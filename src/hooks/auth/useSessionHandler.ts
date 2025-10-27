import { useCallback } from 'react';
import { AuthService } from '../../services/auth/authService';
import { AuthError } from '../../lib/auth/errors';
import type { User } from '../../types';

interface UseSessionHandlerProps {
  setUser: (user: User | null) => void;
  setIsOnboarded: (onboarded: boolean) => void;
  setError: (error: AuthError | null) => void;
}

export function useSessionHandler({ setUser, setIsOnboarded, setError }: UseSessionHandlerProps) {
  const handleSession = useCallback(async (session: any) => {
    try {
      if (!session?.user) {
        setUser(null);
        setIsOnboarded(false);
        return;
      }

      const profile = await AuthService.getProfile(session.user.id);
      
      const userData: User = {
        id: session.user.id,
        email: session.user.email!,
        name: profile?.name || session.user.user_metadata?.name || '',
        role: profile?.role || 'investor',
        avatar: profile?.avatar_url,
        location: profile?.location || '',
        experience: profile?.experience || '',
        goals: profile?.investment_goals || [],
        verified: profile?.verified || false,
        linkedInVerified: profile?.linkedin_verified || false
      };

      setUser(userData);
      setIsOnboarded(Boolean(profile?.role && profile?.name));
      setError(null);
    } catch (err) {
      console.error('Failed to handle session:', err);
      setUser(null);
      setIsOnboarded(false);
      setError(err instanceof AuthError ? err : new AuthError('Failed to load user profile'));
    }
  }, [setUser, setIsOnboarded, setError]);

  return { handleSession };
}