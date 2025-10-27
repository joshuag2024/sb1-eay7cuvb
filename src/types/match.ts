export interface MatchPreferences {
  dealSize: {
    min: number;
    max: number;
  };
  propertyTypes: string[];
  location: {
    state: string;
    radius: number;
  };
  investmentGoals: string[];
}

export interface Match {
  id: string;
  userId: string;
  matchedUserId: string;
  status: 'pending' | 'accepted' | 'rejected';
  createdAt: Date;
  compatibility: number;
  lastInteraction?: Date;
}

export interface SwipeAction {
  userId: string;
  targetUserId: string;
  direction: 'left' | 'right';
  timestamp: Date;
}