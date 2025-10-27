import { useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';

export function useAuthPersistence() {
  const { setUser, setIsLoading, setError } = useAuth();

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        setIsLoading(true);
        try {
          if (event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED') {
            const { data: profile } = await supabase
              .from('profiles')
              .select('*')
              .eq('id', session?.user?.id)
              .single();

            setUser(profile);
          } else if (event === 'SIGNED_OUT') {
            setUser(null);
          }
        } catch (error) {
          setError(error instanceof Error ? error : new Error('Auth state error'));
        } finally {
          setIsLoading(false);
        }
      }
    );

    return () => {
      subscription.unsubscribe();
    };
  }, [setUser, setIsLoading, setError]);
}