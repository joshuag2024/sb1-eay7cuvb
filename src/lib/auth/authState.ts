import { User } from '../../types';
import { supabase } from '../supabase';

export async function initializeAuthState() {
  try {
    const { data: { session }, error: sessionError } = await supabase.auth.getSession();
    
    if (sessionError) throw sessionError;
    if (!session?.user) return { user: null, isOnboarded: false };

    // Get profile data
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', session.user.id)
      .single();

    if (profileError && profileError.code !== 'PGRST116') {
      throw profileError;
    }

    const user = {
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

    return {
      user,
      isOnboarded: Boolean(profile?.role && profile?.name)
    };
  } catch (error) {
    console.error('Auth state initialization error:', error);
    throw error;
  }
}