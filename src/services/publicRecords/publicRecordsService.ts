import { supabase } from '../../lib/supabase';
import type { 
  PublicRecord, 
  PropertyProfile, 
  UserAlert, 
  RecordAlert,
  PublicRecordSearchParams,
  DocumentType 
} from '../../types/publicRecords';

export class PublicRecordsService {
  // Search public records with filters
  static async searchRecords(params: PublicRecordSearchParams): Promise<{
    records: PublicRecord[];
    total: number;
    hasMore: boolean;
  }> {
    try {
      const {
        query,
        filters,
        sortBy = 'recording_date',
        sortOrder = 'desc',
        page = 1,
        limit = 20
      } = params;

      let queryBuilder = supabase
        .from('public_records')
        .select(`
          *,
          property:property_profiles(*)
        `, { count: 'exact' });

      // Apply filters
      if (filters?.counties?.length) {
        queryBuilder = queryBuilder.in('property.county', filters.counties);
      }

      if (filters?.documentTypes?.length) {
        queryBuilder = queryBuilder.in('document_type', filters.documentTypes);
      }

      if (filters?.dateRange) {
        queryBuilder = queryBuilder
          .gte('recording_date', filters.dateRange.start.toISOString())
          .lte('recording_date', filters.dateRange.end.toISOString());
      }

      if (filters?.amountRange) {
        if (filters.amountRange.min) {
          queryBuilder = queryBuilder.or(`loan_amount.gte.${filters.amountRange.min},sale_amount.gte.${filters.amountRange.min}`);
        }
        if (filters.amountRange.max) {
          queryBuilder = queryBuilder.or(`loan_amount.lte.${filters.amountRange.max},sale_amount.lte.${filters.amountRange.max}`);
        }
      }

      if (filters?.riskScoreMin) {
        queryBuilder = queryBuilder.gte('risk_score', filters.riskScoreMin);
      }

      if (filters?.opportunityScoreMin) {
        queryBuilder = queryBuilder.gte('opportunity_score', filters.opportunityScoreMin);
      }

      if (filters?.isDistressed !== undefined) {
        queryBuilder = queryBuilder.eq('is_distressed', filters.isDistressed);
      }

      // Text search
      if (query) {
        queryBuilder = queryBuilder.or(`
          grantor_name.ilike.%${query}%,
          grantee_name.ilike.%${query}%,
          lender_name.ilike.%${query}%,
          property.address.ilike.%${query}%
        `);
      }

      // Sorting
      queryBuilder = queryBuilder.order(sortBy, { ascending: sortOrder === 'asc' });

      // Pagination
      const offset = (page - 1) * limit;
      queryBuilder = queryBuilder.range(offset, offset + limit - 1);

      const { data, error, count } = await queryBuilder;

      if (error) throw error;

      return {
        records: data || [],
        total: count || 0,
        hasMore: (count || 0) > offset + limit
      };
    } catch (error) {
      console.error('Failed to search public records:', error);
      throw error;
    }
  }

  // Get property timeline
  static async getPropertyTimeline(propertyId: string): Promise<PublicRecord[]> {
    try {
      const { data, error } = await supabase
        .from('public_records')
        .select('*')
        .eq('property_id', propertyId)
        .order('recording_date', { ascending: false });

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Failed to get property timeline:', error);
      throw error;
    }
  }

  // Get user alerts
  static async getUserAlerts(userId: string): Promise<UserAlert[]> {
    try {
      const { data, error } = await supabase
        .from('user_alerts')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Failed to get user alerts:', error);
      throw error;
    }
  }

  // Create user alert
  static async createUserAlert(userId: string, alertData: Omit<UserAlert, 'id' | 'userId' | 'createdAt' | 'updatedAt'>): Promise<UserAlert> {
    try {
      const { data, error } = await supabase
        .from('user_alerts')
        .insert({
          user_id: userId,
          ...alertData
        })
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Failed to create user alert:', error);
      throw error;
    }
  }

  // Update user alert
  static async updateUserAlert(alertId: string, updates: Partial<UserAlert>): Promise<UserAlert> {
    try {
      const { data, error } = await supabase
        .from('user_alerts')
        .update(updates)
        .eq('id', alertId)
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Failed to update user alert:', error);
      throw error;
    }
  }

  // Delete user alert
  static async deleteUserAlert(alertId: string): Promise<void> {
    try {
      const { error } = await supabase
        .from('user_alerts')
        .delete()
        .eq('id', alertId);

      if (error) throw error;
    } catch (error) {
      console.error('Failed to delete user alert:', error);
      throw error;
    }
  }

  // Get user record alerts
  static async getUserRecordAlerts(userId: string, status?: string): Promise<RecordAlert[]> {
    try {
      let query = supabase
        .from('record_alerts')
        .select(`
          *,
          public_record:public_records(*,
            property:property_profiles(*)
          )
        `)
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (status) {
        query = query.eq('status', status);
      }

      const { data, error } = await query;

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Failed to get user record alerts:', error);
      throw error;
    }
  }

  // Mark alert as read
  static async markAlertAsRead(alertId: string): Promise<void> {
    try {
      const { error } = await supabase
        .from('record_alerts')
        .update({
          status: 'read',
          read_at: new Date().toISOString()
        })
        .eq('id', alertId);

      if (error) throw error;
    } catch (error) {
      console.error('Failed to mark alert as read:', error);
      throw error;
    }
  }

  // Dismiss alert
  static async dismissAlert(alertId: string): Promise<void> {
    try {
      const { error } = await supabase
        .from('record_alerts')
        .update({
          status: 'dismissed',
          dismissed_at: new Date().toISOString()
        })
        .eq('id', alertId);

      if (error) throw error;
    } catch (error) {
      console.error('Failed to dismiss alert:', error);
      throw error;
    }
  }

  // Get property by address
  static async getPropertyByAddress(address: string, city: string, state: string): Promise<PropertyProfile | null> {
    try {
      const { data, error } = await supabase
        .from('property_profiles')
        .select('*')
        .ilike('address', `%${address}%`)
        .ilike('city', `%${city}%`)
        .eq('state', state)
        .limit(1)
        .single();

      if (error && error.code !== 'PGRST116') throw error;
      return data;
    } catch (error) {
      console.error('Failed to get property by address:', error);
      return null;
    }
  }

  // Create or update property profile
  static async upsertPropertyProfile(propertyData: Omit<PropertyProfile, 'id' | 'createdAt' | 'updatedAt'>): Promise<PropertyProfile> {
    try {
      const { data, error } = await supabase
        .from('property_profiles')
        .upsert(propertyData, {
          onConflict: 'parcel_number,county'
        })
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Failed to upsert property profile:', error);
      throw error;
    }
  }

  // Bulk insert public records
  static async bulkInsertRecords(records: Omit<PublicRecord, 'id' | 'createdAt' | 'updatedAt'>[]): Promise<PublicRecord[]> {
    try {
      const { data, error } = await supabase
        .from('public_records')
        .insert(records)
        .select();

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Failed to bulk insert records:', error);
      throw error;
    }
  }

  // Get distressed properties
  static async getDistressedProperties(county?: string, limit = 50): Promise<PublicRecord[]> {
    try {
      let query = supabase
        .from('public_records')
        .select(`
          *,
          property:property_profiles(*)
        `)
        .eq('is_distressed', true)
        .order('recording_date', { ascending: false })
        .limit(limit);

      if (county) {
        query = query.eq('property.county', county);
      }

      const { data, error } = await query;

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Failed to get distressed properties:', error);
      throw error;
    }
  }

  // Get high opportunity properties
  static async getHighOpportunityProperties(minScore = 70, limit = 50): Promise<PublicRecord[]> {
    try {
      const { data, error } = await supabase
        .from('public_records')
        .select(`
          *,
          property:property_profiles(*)
        `)
        .gte('opportunity_score', minScore)
        .order('opportunity_score', { ascending: false })
        .limit(limit);

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Failed to get high opportunity properties:', error);
      throw error;
    }
  }
}