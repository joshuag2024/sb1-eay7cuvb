export interface Profile {
  id: string;
  email: string;
  name: string;
  role: 'investor' | 'lender' | 'broker' | 'wholesaler';
  avatar_url?: string;
  location?: string;
  experience?: string;
  verified?: boolean;
  linkedin_verified?: boolean;
  investment_goals?: string[];
  created_at: string;
  updated_at: string;
}