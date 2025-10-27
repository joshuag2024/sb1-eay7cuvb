import { UserRole } from './auth';

export interface OnboardingStep {
  id: string;
  title: string;
  isComplete: boolean;
}

export interface InvestorPreferences {
  fundingTimeline: 'immediate' | '1-3months' | '3-6months' | '6-12months';
  minRoi: number;
  maxRoi: number;
  preferredPropertyTypes: string[];
}

export interface LenderPreferences {
  loanTypes: ('conventional' | 'fha' | 'va' | 'hardMoney' | 'bridge')[];
  averageClosingTime: string;
  provideDscr: boolean;
  provideHardMoney: boolean;
}

export interface BrokerPreferences {
  specialization: 'offMarket' | 'turnkey' | 'both';
  propertyTypes: string[];
  marketAreas: string[];
}

export type RolePreferences = InvestorPreferences | LenderPreferences | BrokerPreferences;

export interface OnboardingState {
  currentStep: number;
  steps: OnboardingStep[];
  rolePreferences?: RolePreferences;
  desiredConnections: UserRole[];
  bio?: string;
  profileImage?: string;
  whyKingdomTap?: string;
}