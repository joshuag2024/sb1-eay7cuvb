import { supabase } from '../../lib/supabase';

export class DealMetricsService {
  static async trackEngagement(dealId: string, userId: string, type: 'view' | 'like' | 'share') {
    const { error } = await supabase
      .from('deal_engagement')
      .insert({
        deal_id: dealId,
        user_id: userId,
        type
      })
      .single();

    if (error && error.code !== '23505') { // Ignore unique constraint violations
      throw error;
    }
  }

  static async removeEngagement(dealId: string, userId: string, type: 'like' | 'share') {
    const { error } = await supabase
      .from('deal_engagement')
      .delete()
      .match({
        deal_id: dealId,
        user_id: userId,
        type
      });

    if (error) throw error;
  }

  static async getEngagementStatus(dealId: string, userId: string) {
    const { data, error } = await supabase
      .from('deal_engagement')
      .select('type')
      .match({
        deal_id: dealId,
        user_id: userId
      });

    if (error) throw error;

    return {
      liked: data?.some(e => e.type === 'like') || false,
      shared: data?.some(e => e.type === 'share') || false
    };
  }
}