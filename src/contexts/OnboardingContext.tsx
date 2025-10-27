import React, { createContext, useContext, useState } from 'react';
import { useAuth } from './AuthContext';
import { UnifiedService } from '../services/unified/unifiedService';
import type { OnboardingData } from '../types/auth';

interface OnboardingContextType {
  completeOnboarding: (data: OnboardingData) => Promise<void>;
  isLoading: boolean;
  error: Error | null;
}

const OnboardingContext = createContext<OnboardingContextType | null>(null);

export function OnboardingProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const completeOnboarding = async (data: OnboardingData) => {
    if (!user) throw new Error('User not authenticated');
    
    setIsLoading(true);
    setError(null);
    
    try {
      await UnifiedService.completeOnboarding(user.id, data);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to complete onboarding'));
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <OnboardingContext.Provider value={{
      completeOnboarding,
      isLoading,
      error
    }}>
      {children}
    </OnboardingContext.Provider>
  );
}

export function useOnboarding() {
  const context = useContext(OnboardingContext);
  if (!context) {
    throw new Error('useOnboarding must be used within OnboardingProvider');
  }
  return context;
}