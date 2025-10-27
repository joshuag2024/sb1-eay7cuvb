import type { UserRole } from '../../types/auth';

// Mock user data
export const mockUsers = [
  {
    id: '1',
    email: 'demo@example.com',
    name: 'Demo User',
    role: 'investor' as UserRole,
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e',
    location: 'New York, NY',
    experience: '5-10',
    goals: ['Multi-family', 'Commercial'],
    verified: true,
    linkedInVerified: true,
    isOnboarded: true
  }
];

// Mock onboarding state
export const mockOnboardingState = {
  currentStep: 0,
  steps: [
    { title: 'Basic Info', id: 'basic', isComplete: false },
    { title: 'Role', id: 'role', isComplete: false },
    { title: 'Location', id: 'location', isComplete: false },
    { title: 'Preferences', id: 'preferences', isComplete: false }
  ],
  rolePreferences: null
};