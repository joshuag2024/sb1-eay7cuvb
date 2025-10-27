import { useState, useCallback } from 'react';
import type { OnboardingState, RolePreferences } from '../types/onboarding';
import type { UserRole } from '../types/auth';

const INITIAL_STEPS = [
  { id: 'basic', title: 'Basic Info', isComplete: false },
  { id: 'role', title: 'Role Selection', isComplete: false },
  { id: 'preferences', title: 'Preferences', isComplete: false }
];

export function useOnboarding() {
  const [state, setState] = useState<OnboardingState>({
    currentStep: 0,
    steps: INITIAL_STEPS,
    desiredConnections: []
  });

  const updateStep = useCallback((stepId: string, isComplete: boolean) => {
    setState(prev => ({
      ...prev,
      steps: prev.steps.map(step => 
        step.id === stepId ? { ...step, isComplete } : step
      )
    }));
  }, []);

  const setRolePreferences = useCallback((role: UserRole, preferences: RolePreferences) => {
    setState(prev => ({
      ...prev,
      rolePreferences: preferences
    }));
    updateStep('preferences', true);
  }, [updateStep]);

  const updateDesiredConnections = useCallback((connections: UserRole[]) => {
    setState(prev => ({
      ...prev,
      desiredConnections: connections
    }));
  }, []);

  const nextStep = useCallback(() => {
    setState(prev => ({
      ...prev,
      currentStep: Math.min(prev.currentStep + 1, prev.steps.length + 1)
    }));
  }, []);

  const previousStep = useCallback(() => {
    setState(prev => ({
      ...prev,
      currentStep: Math.max(prev.currentStep - 1, 0)
    }));
  }, []);

  return {
    state,
    updateStep,
    setRolePreferences,
    updateDesiredConnections,
    nextStep,
    previousStep
  };
}