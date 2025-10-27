import { supabase } from '../supabase';
import type { User } from '../../types';

export const profileClient = {
  async getProfile(userId: string) {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select(`
          id,
          email,
          name,
          role,
          avatar_url,
          location,
          experience,
          verified,
          linkedin_verified,
          investment_goals
        `)
        .eq('id', userId)
        .single();

      if (error && error.code !== 'PGRST116') {
        throw error;
      }

      return data;
    } catch (error) {
      console.error('Profile fetch error:', error);
      return null;
    }
  },

  async ensureProfile(userId: string, email: string, name: string) {
    try {
      const { error } = await supabase
        .from('profiles')
        .upsert({
          id: userId,
          email,
          name,
          role: 'investor',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        });

      if (error) throw error;
    } catch (error) {
      console.error('Profile creation error:', error);
      throw error;
    }
  },

  async updateProfile(userId: string, data: Partial<User>) {
    try {
      const { error } = await supabase
        .from('profiles')
        .update({
          ...data,
          updated_at: new Date().toISOString()
        })
        .eq('id', userId);

      if (error) throw error;
    } catch (error) {
      console.error('Profile update error:', error);
      throw error;
    }
  }
};