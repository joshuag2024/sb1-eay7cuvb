import { supabase } from '../../lib/supabase/client';

interface ProfileData {
  email: string;
  name: string;
  role: string;
}

export class ProfileService {
  static async getOrCreateProfile(userId: string, data?: ProfileData) {
    try {
      // First try to get existing profile
      const { data: profile, error: fetchError } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();

      // If profile exists, return it
      if (profile) {
        return profile;
      }

      // If no profile exists and we have data, create one
      if (data) {
        const { data: newProfile, error: createError } = await supabase
          .from('profiles')
          .insert({
            id: userId,
            email: data.email,
            name: data.name,
            role: data.role,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          })
          .select()
          .single();

        if (createError) {
          console.error('Profile creation error:', createError);
          throw createError;
        }

        return newProfile;
      }

      return null;
    } catch (error) {
      console.error('Profile service error:', error);
      throw error;
    }
  }
}