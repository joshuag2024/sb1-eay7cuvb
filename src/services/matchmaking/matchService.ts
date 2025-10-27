import { supabase } from '../../lib/supabase';
import type { MatchPreferencesData } from '../../types/matchmaking';

export class MatchService {
  static async getMatches(userId: string) {
    const { data, error } = await supabase
      .from('matches')
      .select(`
        *,
        matched_user:matched_user_id (
          name,
          role,
          profiles (*)
        )
      `)
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data;
  }

  static async createMatch(userId: string, matchedUserId: string, compatibilityScore: number) {
    const { error } = await supabase
      .from('matches')
      .insert({
        user_id: userId,
        matched_user_id: matchedUserId,
        compatibility_score: compatibilityScore
      });

    if (error) throw error;
  }

  static async updateMatchStatus(matchId: string, status: 'accepted' | 'rejected') {
    const { error } = await supabase
      .from('matches')
      .update({ status })
      .eq('id', matchId);

    if (error) throw error;
  }

  static async getPreferences(userId: string) {
    const { data, error } = await supabase
      .from('match_preferences')
      .select('*')
      .eq('user_id', userId)
      .single();

    if (error && error.code !== 'PGRST116') throw error;
    return data;
  }

  static async updatePreferences(userId: string, preferences: MatchPreferencesData) {
    const { error } = await supabase
      .from('match_preferences')
      .upsert({
        user_id: userId,
        ...preferences,
        updated_at: new Date()
      });

    if (error) throw error;
  }
}