import { useState } from 'react';
import type { OnboardingData, UserRole } from '../types/auth';

interface OnboardingState {
  role?: UserRole;
  location?: string;
  experience?: string;
  name?: string;
  email?: string;
}

export function useOnboardingState() {
  const [state, setState] = useState<OnboardingState>({});

  const updateState = (data: Partial<OnboardingState>) => {
    setState(prev => ({ ...prev, ...data }));
  };

  const getOnboardingData = (): Partial<OnboardingData> => {
    return {
      ...state,
      onboardingCompleted: true
    };
  };

  return {
    state,
    updateState,
    getOnboardingData
  };
}