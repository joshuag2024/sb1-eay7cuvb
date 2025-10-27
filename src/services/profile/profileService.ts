import { supabase } from '../../lib/supabase';
import type { User } from '../../types';

export class ProfileService {
  static async getProfile(userId: string) {
    const { data, error } = await supabase
      .from('profiles')
      .select(`
        *,
        name,
        email,
        role
      `)
      .eq('id', userId)
      .single();

    if (error && error.code !== 'PGRST116') {
      console.error('Profile fetch error:', error);
      return null;
    }

    return data;
  }

  static async updateProfile(userId: string, updates: Partial<User>) {
    const { error } = await supabase
      .from('profiles')
      .upsert({
        id: userId,
        ...updates,
        updated_at: new Date()
      });

    if (error) throw error;
  }
}