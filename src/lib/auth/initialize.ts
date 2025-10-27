import { supabase } from '../supabase/client';
import { AuthError } from './errors';

export async function initializeAuth() {
  try {
    // Check if we have environment variables
    const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
    const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseAnonKey) {
      throw new AuthError('Missing Supabase configuration');
    }

    // Try to get the session
    const { data: { session }, error: sessionError } = await supabase.auth.getSession();
    
    if (sessionError) {
      throw sessionError;
    }

    return {
      session,
      error: null
    };
  } catch (error) {
    console.error('Auth initialization error:', error);
    return {
      session: null,
      error: new AuthError(
        error instanceof Error ? error.message : 'Failed to initialize authentication'
      )
    };
  }
}