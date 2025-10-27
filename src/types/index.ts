export type UserRole = 'investor' | 'lender' | 'broker' | 'wholesaler';

export interface User {
  id: string;
  role: UserRole;
  name: string;
  email: string;
  avatar?: string;
  location: string;
  experience: string;
  goals: string[];
  verified: boolean;
  linkedInVerified: boolean;
  licenseNumber?: string; // MLS/NMLS number
}

export interface Match {
  id: string;
  userId: string;
  matchedUserId: string;
  status: 'pending' | 'accepted' | 'rejected';
  createdAt: Date;
}

export interface Deal {
  id: string;
  userId: string;
  title: string;
  price: number;
  location: string;
  propertyType: string;
  roi: number;
  description: string;
  images: string[];
  createdAt: Date;
}