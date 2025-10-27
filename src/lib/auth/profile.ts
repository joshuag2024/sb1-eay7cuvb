import { supabase } from '../supabase/client';
import type { User } from '../../types';
import type { User as SupabaseUser } from '@supabase/supabase-js';

export function mapUserData(
  authUser: SupabaseUser, 
  profile: any | null
): User {
  return {
    id: authUser.id,
    email: authUser.email!,
    name: profile?.name || authUser.user_metadata?.name || '',
    role: profile?.role || 'investor',
    avatar: profile?.avatar_url,
    location: profile?.location || '',
    experience: profile?.experience || '',
    goals: profile?.investment_goals || [],
    verified: profile?.verified || false,
    linkedInVerified: profile?.linkedin_verified || false
  };
}

export async function getProfile(userId: string) {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .maybeSingle();

    if (error && error.code !== 'PGRST116') {
      throw error;
    }

    return data;
  } catch (error) {
    console.error('Profile fetch error:', error);
    return null;
  }
}

export async function createProfile(userId: string, email: string, name: string) {
  const { error } = await supabase
    .from('profiles')
    .insert({
      id: userId,
      email,
      name,
      role: 'investor',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    });

  if (error) throw error;
}

export async function ensureProfile(userId: string, email: string, name: string) {
  const profile = await getProfile(userId);
  
  if (!profile) {
    await createProfile(userId, email, name);
    return await getProfile(userId);
  }
  
  return profile;
}