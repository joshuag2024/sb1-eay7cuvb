import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { UnifiedService } from '../services/unified/unifiedService';
import { useOnboardingState } from './useOnboardingState';
import type { UserRole } from '../types/auth';

export function useOnboardingFlow() {
  const { user, updateProfile } = useAuth();
  const [currentStep, setCurrentStep] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { state, updateState, getOnboardingData } = useOnboardingState();

  const saveOnboardingData = async () => {
    if (!user?.id) {
      throw new Error('User not authenticated');
    }

    setIsLoading(true);
    setError(null);

    try {
      const data = getOnboardingData();
      await UnifiedService.completeOnboarding(user.id, data);
      
      // Update user profile with onboarding data
      await updateProfile({
        ...data,
        onboardingCompleted: true
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save onboarding data');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const handleRoleSelect = async (role: UserRole) => {
    try {
      updateState({ role });
      await saveOnboardingData();
      setCurrentStep(prev => prev + 1);
    } catch (err) {
      console.error('Failed to save role:', err);
    }
  };

  const handleLocationExperience = async (data: { location: string; experience: string }) => {
    try {
      updateState(data);
      await saveOnboardingData();
      setCurrentStep(prev => prev + 1);
    } catch (err) {
      console.error('Failed to save location and experience:', err);
    }
  };

  const completeOnboarding = async (data: any) => {
    try {
      updateState(data);
      await saveOnboardingData();
      setCurrentStep(prev => prev + 1);
    } catch (err) {
      console.error('Failed to complete onboarding:', err);
    }
  };

  return {
    currentStep,
    setCurrentStep,
    error,
    isLoading,
    onboardingState: state,
    handleRoleSelect,
    handleLocationExperience,
    completeOnboarding
  };
}