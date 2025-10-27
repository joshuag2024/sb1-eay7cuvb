import { generateUUID } from '../../utils/uuid';
import type { User } from '../../types';
import type { Deal, DealFormData } from '../../types/deal';
import type { Connection, ConnectionFilters } from '../../types/connection';
import type { MatchProfile, MatchPreferencesData } from '../../types/matchmaking';
import type { Message, Conversation } from '../../types/message';
import type { Notification } from '../../types/notification';
import type { PublicRecord, UserAlert, RecordAlert, PublicRecordSearchParams } from '../../types/publicRecords';

// Centralized data store for all mock data
class DataStore {
  private static instance: DataStore;
  private data: {
    users: Map<string, User>;
    deals: Map<string, Deal>;
    connections: Map<string, Connection>;
    profiles: Map<string, MatchProfile>;
    conversations: Map<string, Conversation>;
    messages: Map<string, Message[]>;
    notifications: Notification[];
    publicRecords: Map<string, PublicRecord>;
    userAlerts: Map<string, UserAlert[]>;
    recordAlerts: Map<string, RecordAlert[]>;
  };

  private constructor() {
    this.data = {
      users: new Map(),
      deals: new Map(),
      connections: new Map(),
      profiles: new Map(),
      conversations: new Map(),
      messages: new Map(),
      notifications: [],
      publicRecords: new Map(),
      userAlerts: new Map(),
      recordAlerts: new Map()
    };
    this.initializeMockData();
  }

  static getInstance(): DataStore {
    if (!DataStore.instance) {
      DataStore.instance = new DataStore();
    }
    return DataStore.instance;
  }

  private initializeMockData() {
    // Initialize with sample data
    this.initializeDeals();
    this.initializeConnections();
    this.initializeProfiles();
    this.initializeConversations();
    this.initializeNotifications();
    this.initializePublicRecords();
  }

  private initializeDeals() {
    const deals: Deal[] = [
      {
        id: '1',
        userId: 'user1',
        title: 'Multi-Family Investment Opportunity',
        description: 'Turn-key 4-unit property in prime location with excellent cash flow potential.',
        price: 750000,
        location: { address: '123 Main St', city: 'Austin', state: 'TX', zip: '78701' },
        propertyType: 'multi-family',
        roi: 12,
        images: ['https://images.unsplash.com/photo-1560520653-9e0e4c89eb11'],
        status: 'active',
        createdAt: new Date(),
        updatedAt: new Date(),
        metrics: { views: 156, likes: 23, shares: 5, points: 100 },
        engagement: { likes: [], comments: [], shares: [] },
        tags: ['Off Market', 'Value Add']
      },
      {
        id: '2',
        userId: 'user2',
        title: 'Commercial Retail Space',
        description: 'Prime retail location in downtown business district.',
        price: 1200000,
        location: { address: '456 Commerce Ave', city: 'Dallas', state: 'TX', zip: '75201' },
        propertyType: 'commercial',
        roi: 8.5,
        images: ['https://images.unsplash.com/photo-1582407947304-fd86f028f716'],
        status: 'active',
        createdAt: new Date(),
        updatedAt: new Date(),
        metrics: { views: 89, likes: 12, shares: 3, points: 75 },
        engagement: { likes: [], comments: [], shares: [] },
        tags: ['NNN Lease', 'High Traffic']
      }
    ];

    deals.forEach(deal => this.data.deals.set(deal.id, deal));
  }

  private initializeConnections() {
    const connections: Connection[] = [
      {
        id: generateUUID(),
        userId: 'user-1',
        connectedUserId: 'user-2',
        status: 'accepted',
        createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        updatedAt: new Date(),
        lastInteractionAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        isNew: false,
        user: {
          name: 'Sarah Wilson',
          role: 'broker',
          avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80',
          location: 'Austin, TX',
          verified: true
        }
      }
    ];

    connections.forEach(conn => this.data.connections.set(conn.id, conn));
  }

  private initializeProfiles() {
    const profiles: MatchProfile[] = [
      {
        id: generateUUID(),
        name: 'Jessica Thompson',
        role: 'investor',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330',
        location: 'Austin, TX',
        experience: '5-10 years',
        dealPreferences: ['Multi-family', 'Commercial'],
        verified: true,
        level: 3,
        points: 1250,
        metrics: { deals: 12, responseRate: 95, matches: 24 }
      }
    ];

    profiles.forEach(profile => this.data.profiles.set(profile.id, profile));
  }

  private initializeConversations() {
    const conversations: Conversation[] = [
      {
        id: '1',
        participants: ['current-user', 'user-2'],
        lastMessage: {
          id: 'm1',
          conversationId: '1',
          senderId: 'user-2',
          recipientId: 'current-user',
          content: 'Hey, interested in the property you listed!',
          status: 'delivered',
          createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000)
        },
        unreadCount: 1,
        createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        updatedAt: new Date(Date.now() - 2 * 60 * 60 * 1000)
      }
    ];

    conversations.forEach(conv => {
      this.data.conversations.set(conv.id, conv);
      this.data.messages.set(conv.id, []);
    });
  }

  private initializeNotifications() {
    this.data.notifications = [
      {
        id: generateUUID(),
        type: 'message',
        message: 'New message from Sarah Wilson',
        read: false,
        createdAt: new Date(Date.now() - 30 * 60 * 1000),
        data: { userId: 'user-2' }
      }
    ];
  }

  private initializePublicRecords() {
    // Initialize with sample public records data
    const records: PublicRecord[] = [
      {
        id: generateUUID(),
        propertyId: generateUUID(),
        documentType: 'foreclosure',
        documentNumber: 'FC-2024-001',
        recordingDate: new Date('2024-01-15'),
        grantorName: 'Bank of America',
        granteeName: 'REO Holdings LLC',
        lenderName: 'Wells Fargo',
        loanAmount: 320000,
        saleAmount: 380000,
        interestRate: 6.5,
        loanTermMonths: 360,
        isDistressed: true,
        riskScore: 85,
        opportunityScore: 90,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];

    records.forEach(record => this.data.publicRecords.set(record.id, record));
  }

  // Unified API methods
  async getDeals(filters?: any): Promise<Deal[]> {
    await this.simulateDelay();
    let deals = Array.from(this.data.deals.values());

    if (filters) {
      deals = this.applyDealFilters(deals, filters);
    }

    return deals;
  }

  async createDeal(dealData: DealFormData): Promise<Deal> {
    await this.simulateDelay();
    
    const newDeal: Deal = {
      id: generateUUID(),
      userId: 'current-user',
      title: dealData.title,
      description: dealData.description || '',
      price: parseFloat(dealData.price),
      location: dealData.location,
      propertyType: dealData.propertyType,
      roi: parseFloat(dealData.roi),
      images: dealData.images.map(file => URL.createObjectURL(file)),
      status: 'active',
      createdAt: new Date(),
      updatedAt: new Date(),
      metrics: { views: 0, likes: 0, shares: 0, points: 50 },
      engagement: { likes: [], comments: [], shares: [] },
      tags: dealData.tags || []
    };

    this.data.deals.set(newDeal.id, newDeal);
    return newDeal;
  }

  async getConnections(filters: ConnectionFilters = {}): Promise<Connection[]> {
    await this.simulateDelay();
    let connections = Array.from(this.data.connections.values());

    if (filters.role) {
      connections = connections.filter(conn => conn.user.role === filters.role);
    }

    if (filters.query) {
      const query = filters.query.toLowerCase();
      connections = connections.filter(conn => 
        conn.user.name.toLowerCase().includes(query)
      );
    }

    return connections;
  }

  async getMatchProfiles(preferences: MatchPreferencesData): Promise<MatchProfile[]> {
    await this.simulateDelay();
    let profiles = Array.from(this.data.profiles.values());

    if (preferences.minResponseRate) {
      profiles = profiles.filter(p => p.metrics.responseRate >= preferences.minResponseRate);
    }

    return profiles;
  }

  async getConversations(): Promise<Conversation[]> {
    await this.simulateDelay();
    return Array.from(this.data.conversations.values());
  }

  async getMessages(conversationId: string): Promise<Message[]> {
    await this.simulateDelay();
    return this.data.messages.get(conversationId) || [];
  }

  async sendMessage(conversationId: string, content: string, attachments?: File[]): Promise<Message> {
    await this.simulateDelay();

    const newMessage: Message = {
      id: generateUUID(),
      conversationId,
      senderId: 'current-user',
      recipientId: conversationId === '1' ? 'user-2' : 'user-3',
      content,
      status: 'sent',
      createdAt: new Date(),
      attachments: attachments?.map(file => ({
        id: generateUUID(),
        type: file.type.startsWith('image/') ? 'image' : 'document',
        url: URL.createObjectURL(file),
        name: file.name
      }))
    };

    const messages = this.data.messages.get(conversationId) || [];
    messages.push(newMessage);
    this.data.messages.set(conversationId, messages);

    return newMessage;
  }

  async getNotifications(): Promise<Notification[]> {
    await this.simulateDelay();
    return [...this.data.notifications];
  }

  async markNotificationAsRead(id: string): Promise<void> {
    await this.simulateDelay();
    this.data.notifications = this.data.notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    );
  }

  async searchPublicRecords(params: PublicRecordSearchParams): Promise<{
    records: PublicRecord[];
    total: number;
    hasMore: boolean;
  }> {
    await this.simulateDelay();
    
    let records = Array.from(this.data.publicRecords.values());
    
    // Apply filters
    if (params.filters) {
      records = this.applyPublicRecordFilters(records, params.filters);
    }

    // Apply sorting
    records = this.sortPublicRecords(records, params.sortBy, params.sortOrder);

    // Apply pagination
    const page = params.page || 1;
    const limit = params.limit || 20;
    const offset = (page - 1) * limit;
    const paginatedRecords = records.slice(offset, offset + limit);

    return {
      records: paginatedRecords,
      total: records.length,
      hasMore: records.length > offset + limit
    };
  }

  // Helper methods
  private async simulateDelay(ms: number = 500): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  private applyDealFilters(deals: Deal[], filters: any): Deal[] {
    return deals.filter(deal => {
      if (filters.propertyType && deal.propertyType !== filters.propertyType) return false;
      if (filters.minPrice && deal.price < Number(filters.minPrice)) return false;
      if (filters.maxPrice && deal.price > Number(filters.maxPrice)) return false;
      if (filters.minRoi && deal.roi < Number(filters.minRoi)) return false;
      return true;
    });
  }

  private applyPublicRecordFilters(records: PublicRecord[], filters: any): PublicRecord[] {
    return records.filter(record => {
      if (filters.documentTypes?.length && !filters.documentTypes.includes(record.documentType)) return false;
      if (filters.isDistressed !== undefined && record.isDistressed !== filters.isDistressed) return false;
      if (filters.riskScoreMin && (!record.riskScore || record.riskScore < filters.riskScoreMin)) return false;
      return true;
    });
  }

  private sortPublicRecords(records: PublicRecord[], sortBy?: string, sortOrder?: string): PublicRecord[] {
    return records.sort((a, b) => {
      let aValue: any, bValue: any;

      switch (sortBy) {
        case 'recording_date':
          aValue = a.recordingDate.getTime();
          bValue = b.recordingDate.getTime();
          break;
        case 'loan_amount':
          aValue = a.loanAmount || 0;
          bValue = b.loanAmount || 0;
          break;
        default:
          aValue = a.recordingDate.getTime();
          bValue = b.recordingDate.getTime();
      }

      return sortOrder === 'asc' ? aValue - bValue : bValue - aValue;
    });
  }

  // User management
  async createUser(email: string, password: string, name: string): Promise<User> {
    await this.simulateDelay();
    
    const user: User = {
      id: generateUUID(),
      email,
      name,
      role: 'investor',
      avatar: null,
      location: '',
      experience: '',
      goals: [],
      verified: false,
      linkedInVerified: false
    };

    this.data.users.set(user.id, user);
    return user;
  }

  async getUser(id: string): Promise<User | null> {
    await this.simulateDelay();
    return this.data.users.get(id) || null;
  }

  async updateUser(id: string, updates: Partial<User>): Promise<User | null> {
    await this.simulateDelay();
    const user = this.data.users.get(id);
    if (!user) return null;

    const updatedUser = { ...user, ...updates };
    this.data.users.set(id, updatedUser);
    return updatedUser;
  }

  // Clear all data (for testing)
  clear(): void {
    this.data = {
      users: new Map(),
      deals: new Map(),
      connections: new Map(),
      profiles: new Map(),
      conversations: new Map(),
      messages: new Map(),
      notifications: [],
      publicRecords: new Map(),
      userAlerts: new Map(),
      recordAlerts: new Map()
    };
  }
}

export const dataStore = DataStore.getInstance();