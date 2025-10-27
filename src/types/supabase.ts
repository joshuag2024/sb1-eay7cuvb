export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          email: string;
          name: string | null;
          role: 'investor' | 'lender' | 'broker' | 'wholesaler' | null;
          avatar_url: string | null;
          location: string | null;
          experience: string | null;
          verified: boolean;
          linkedin_verified: boolean;
          investment_goals: string[] | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          name?: string | null;
          role?: 'investor' | 'lender' | 'broker' | 'wholesaler' | null;
          avatar_url?: string | null;
          location?: string | null;
          experience?: string | null;
          verified?: boolean;
          linkedin_verified?: boolean;
          investment_goals?: string[] | null;
        };
        Update: {
          email?: string;
          name?: string | null;
          role?: 'investor' | 'lender' | 'broker' | 'wholesaler' | null;
          avatar_url?: string | null;
          location?: string | null;
          experience?: string | null;
          verified?: boolean;
          linkedin_verified?: boolean;
          investment_goals?: string[] | null;
        };
      };
    };
  };
}