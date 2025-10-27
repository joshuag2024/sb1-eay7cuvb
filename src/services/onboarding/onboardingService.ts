import { supabase } from '../../lib/supabase';
import type { OnboardingData } from '../../types/auth';

export class OnboardingService {
  static async saveOnboardingData(userId: string, data: Partial<OnboardingData>) {
    try {
      // Validate UUID format
      if (!userId.match(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i)) {
        throw new Error('Invalid user ID format');
      }

      const { error } = await supabase
        .from('profiles')
        .update({
          role: data.role,
          name: data.name,
          location: data.location,
          experience: data.experience,
          onboarding_data: data,
          onboarding_completed: true,
          updated_at: new Date().toISOString()
        })
        .eq('id', userId);

      if (error) throw error;
    } catch (err) {
      console.error('Failed to save onboarding data:', err);
      throw new Error('Failed to save onboarding data. Please try again.');
    }
  }

  static async getOnboardingStatus(userId: string) {
    try {
      // Validate UUID format
      if (!userId.match(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i)) {
        throw new Error('Invalid user ID format');
      }

      const { data, error } = await supabase
        .from('profiles')
        .select('onboarding_completed, onboarding_data')
        .eq('id', userId)
        .single();

      if (error) throw error;
      return {
        completed: data?.onboarding_completed || false,
        data: data?.onboarding_data || {}
      };
    } catch (err) {
      console.error('Failed to get onboarding status:', err);
      throw new Error('Failed to get onboarding status');
    }
  }
}