import type { UserRole } from './auth';

export interface Connection {
  id: string;
  userId: string;
  connectedUserId: string;
  status: 'pending' | 'accepted' | 'declined';
  createdAt: Date;
  updatedAt: Date;
  lastInteractionAt: Date | null;
  isNew: boolean;
  user: {
    name: string;
    role: UserRole;
    avatar: string | null;
    location: string;
    verified: boolean;
  };
}

export interface ConnectionFilters {
  role?: UserRole;
  location?: string;
  sortBy?: 'recent' | 'name' | 'activity';
  query?: string;
}