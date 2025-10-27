export type UserRole = 'investor' | 'lender' | 'broker' | 'wholesaler';

export interface OnboardingData {
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  experience: string;
  location: string;
  propertyTypes: string[];
  linkedInVerified: boolean;
  licenseNumber?: string;
}

export interface AuthState {
  step: 'role' | 'questions' | 'verification' | 'complete';
  data: Partial<OnboardingData>;
}