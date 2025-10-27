export interface MatchProfile {
  id: string;
  name: string;
  role: 'investor' | 'lender' | 'broker' | 'wholesaler';
  avatar?: string;
  location: string;
  experience: string;
  dealPreferences: string[];
  verified: boolean;
  level: number;
  points: number;
  metrics: {
    deals: number;
    responseRate: number;
    matches: number;
  };
}

export interface MatchPreferencesData {
  dealSize: {
    min: number;
    max: number;
  };
  propertyTypes: string[];
  locationRadius: number;
  minResponseRate: number;
}

export interface SwipeAction {
  userId: string;
  targetUserId: string;
  direction: 'left' | 'right';
  timestamp: Date;
}