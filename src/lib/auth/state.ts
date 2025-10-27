import { supabase } from '../supabase/client';
import { getProfile, mapUserData, ensureProfile } from './profile';

export async function initializeAuthState() {
  try {
    const { data: { session }, error: sessionError } = await supabase.auth.getSession();
    
    if (sessionError) throw sessionError;
    if (!session?.user) return { user: null, isOnboarded: false };

    // Get or create profile
    const profile = await ensureProfile(
      session.user.id,
      session.user.email!,
      session.user.user_metadata?.name || ''
    );

    if (!profile) {
      throw new Error('Failed to initialize user profile');
    }

    const user = mapUserData(session.user, profile);
    // Consider a user onboarded only if they have completed role selection
    const isOnboarded = Boolean(profile?.role);

    return { user, isOnboarded };
  } catch (error) {
    console.error('Auth state initialization error:', error);
    throw new Error(error instanceof Error ? error.message : 'Authentication failed');
  }
}