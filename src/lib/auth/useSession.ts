import { useEffect, useCallback } from 'react';
import { supabase } from '../supabase/client';
import type { Session } from '@supabase/supabase-js';
import type { AuthError } from './errors';

interface UseSessionProps {
  onSession: (session: Session | null) => Promise<void>;
  onError: (error: AuthError) => void;
}

export function useSession({ onSession, onError }: UseSessionProps) {
  const handleSession = useCallback(async (session: Session | null) => {
    try {
      await onSession(session);
    } catch (err) {
      console.error('Session handling error:', err);
      onError(err as AuthError);
    }
  }, [onSession, onError]);

  useEffect(() => {
    let mounted = true;

    async function initializeSession() {
      try {
        const { data: { session }, error } = await supabase.auth.getSession();
        if (error) throw error;
        if (mounted) {
          await handleSession(session);
        }
      } catch (err) {
        console.error('Session initialization error:', err);
        if (mounted) {
          onError(err as AuthError);
        }
      }
    }

    initializeSession();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (!mounted) return;

      try {
        if (event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED') {
          await handleSession(session);
        } else if (event === 'SIGNED_OUT') {
          await handleSession(null);
        }
      } catch (err) {
        console.error('Auth state change error:', err);
        onError(err as AuthError);
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [handleSession, onError]);
}