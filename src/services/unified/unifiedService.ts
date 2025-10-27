import { dataStore } from '../data/dataStore';
import type { User } from '../../types';
import type { Deal, DealFormData } from '../../types/deal';
import type { Connection, ConnectionFilters } from '../../types/connection';
import type { MatchProfile, MatchPreferencesData } from '../../types/matchmaking';
import type { Message, Conversation } from '../../types/message';
import type { Notification } from '../../types/notification';
import type { PublicRecord, PublicRecordSearchParams } from '../../types/publicRecords';

// Unified service layer that replaces all individual mock services
export class UnifiedService {
  // Authentication
  static async signIn(email: string, password: string): Promise<{ data: { user: User }, error: null }> {
    if (password.length < 6) {
      throw new Error('Invalid email or password');
    }
    
    const user = await dataStore.createUser(email, password, email.split('@')[0]);
    return { data: { user }, error: null };
  }

  static async signUp(email: string, password: string, name: string): Promise<{ data: { user: User }, error: null }> {
    if (password.length < 8) {
      throw new Error('Password must be at least 8 characters');
    }
    
    const user = await dataStore.createUser(email, password, name);
    return { data: { user }, error: null };
  }

  static async signOut(): Promise<void> {
    // Clear any session data
    localStorage.removeItem('mock_auth_user');
  }

  static async getProfile(userId: string): Promise<User | null> {
    return await dataStore.getUser(userId);
  }

  static async updateProfile(userId: string, updates: Partial<User>): Promise<void> {
    await dataStore.updateUser(userId, updates);
  }

  // Deals
  static async getDeals(filters?: any): Promise<Deal[]> {
    return await dataStore.getDeals(filters);
  }

  static async createDeal(dealData: DealFormData): Promise<Deal> {
    return await dataStore.createDeal(dealData);
  }

  static async likeDeal(dealId: string, userId: string): Promise<void> {
    // Implementation for liking deals
    console.log(`User ${userId} liked deal ${dealId}`);
  }

  // Connections
  static async getConnections(filters: ConnectionFilters = {}): Promise<Connection[]> {
    return await dataStore.getConnections(filters);
  }

  static async removeConnection(connectionId: string): Promise<void> {
    console.log('Removing connection:', connectionId);
  }

  // Matchmaking
  static async getMatchProfiles(preferences: MatchPreferencesData): Promise<MatchProfile[]> {
    return await dataStore.getMatchProfiles(preferences);
  }

  static async getCurrentProfile(): Promise<MatchProfile | null> {
    const profiles = await dataStore.getMatchProfiles({
      dealSize: { min: 0, max: 1000000 },
      propertyTypes: [],
      locationRadius: 50,
      minResponseRate: 0
    });
    return profiles[0] || null;
  }

  static async recordSwipe(profileId: string, direction: 'left' | 'right'): Promise<void> {
    console.log(`Swiped ${direction} on profile ${profileId}`);
  }

  // Messaging
  static async getConversations(): Promise<Conversation[]> {
    return await dataStore.getConversations();
  }

  static async getMessages(conversationId: string): Promise<Message[]> {
    return await dataStore.getMessages(conversationId);
  }

  static async sendMessage(conversationId: string, content: string, attachments?: File[]): Promise<Message> {
    return await dataStore.sendMessage(conversationId, content, attachments);
  }

  static async markAsRead(conversationId: string): Promise<void> {
    console.log('Marking conversation as read:', conversationId);
  }

  // Notifications
  static async getNotifications(): Promise<Notification[]> {
    return await dataStore.getNotifications();
  }

  static async markNotificationAsRead(id: string): Promise<void> {
    await dataStore.markNotificationAsRead(id);
  }

  static getUnreadCount(): number {
    return dataStore.getNotifications().then(notifications => 
      notifications.filter(n => !n.read).length
    ).catch(() => 0) as any;
  }

  // Public Records
  static async searchPublicRecords(params: PublicRecordSearchParams): Promise<{
    records: PublicRecord[];
    total: number;
    hasMore: boolean;
  }> {
    return await dataStore.searchPublicRecords(params);
  }

  static async getPropertyTimeline(propertyId: string): Promise<PublicRecord[]> {
    const result = await dataStore.searchPublicRecords({
      filters: { keywords: propertyId },
      sortBy: 'recording_date',
      sortOrder: 'desc'
    });
    return result.records;
  }

  // Public Records Alerts
  static async getUserAlerts(userId: string): Promise<any[]> {
    // Mock implementation - return empty array for now
    return [];
  }

  static async createUserAlert(userId: string, alertData: any): Promise<any> {
    // Mock implementation
    return {
      id: Math.random().toString(36).substr(2, 9),
      userId,
      ...alertData,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  static async updateUserAlert(alertId: string, updates: any): Promise<any> {
    // Mock implementation
    return {
      id: alertId,
      ...updates,
      updatedAt: new Date()
    };
  }

  static async deleteUserAlert(alertId: string): Promise<void> {
    // Mock implementation
    console.log('Deleting alert:', alertId);
  }

  static async getUserRecordAlerts(userId: string, status?: string): Promise<any[]> {
    // Mock implementation
    return [];
  }

  static async markAlertAsRead(alertId: string): Promise<void> {
    // Mock implementation
    console.log('Marking alert as read:', alertId);
  }

  static async dismissAlert(alertId: string): Promise<void> {
    // Mock implementation
    console.log('Dismissing alert:', alertId);
  }

  // Onboarding
  static async completeOnboarding(userId: string, data: any): Promise<void> {
    await dataStore.updateUser(userId, { ...data, onboardingCompleted: true });
  }

  static async getOnboardingStatus(userId: string): Promise<boolean> {
    const user = await dataStore.getUser(userId);
    return user?.onboardingCompleted || false;
  }
}