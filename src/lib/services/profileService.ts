import { supabase } from '../supabase/client';

export const profileService = {
  async getOrCreateProfile(userId: string, email: string, name: string) {
    try {
      // First try to get existing profile
      const { data: profile, error: fetchError } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();

      // If profile exists, return it
      if (profile && !fetchError) {
        return profile;
      }

      // If no profile exists (and not other error), create one
      if (fetchError?.code === 'PGRST116') {
        const { data: newProfile, error: createError } = await supabase
          .from('profiles')
          .insert({
            id: userId,
            email,
            name,
            role: 'investor',
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          })
          .select()
          .single();

        if (createError) throw createError;
        return newProfile;
      }

      // If there was a different error, throw it
      if (fetchError) throw fetchError;

      return null;
    } catch (error) {
      console.error('Profile service error:', error);
      throw error;
    }
  },

  async updateProfile(userId: string, data: any) {
    const { error } = await supabase
      .from('profiles')
      .update({
        ...data,
        updated_at: new Date().toISOString()
      })
      .eq('id', userId);

    if (error) throw error;
  }
};