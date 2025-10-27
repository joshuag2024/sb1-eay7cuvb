import React from 'react';
import { RoleSelection } from './steps/RoleSelection';
import { LocationExperience } from './steps/LocationExperience';
import { RoleQuestions } from './steps/RoleQuestions';
import { Success } from './steps/Success';
import { OnboardingContainer } from './OnboardingContainer';
import { useOnboardingFlow } from '../../hooks/useOnboardingFlow';

const ONBOARDING_STEPS = [
  { title: 'Role', id: 'role' },
  { title: 'Location', id: 'location' },
  { title: 'Preferences', id: 'preferences' }
];

export function OnboardingFlow() {
  const {
    currentStep,
    setCurrentStep,
    error,
    isLoading,
    onboardingState,
    handleRoleSelect,
    handleLocationExperience,
    completeOnboarding
  } = useOnboardingFlow();

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return <RoleSelection onSelect={handleRoleSelect} />;
      case 1:
        return (
          <LocationExperience
            role={onboardingState.role!}
            onComplete={handleLocationExperience}
            onBack={() => setCurrentStep(prev => prev - 1)}
          />
        );
      case 2:
        return (
          <RoleQuestions
            role={onboardingState.role!}
            onComplete={completeOnboarding}
            onBack={() => setCurrentStep(prev => prev - 1)}
          />
        );
      case 3:
        return <Success />;
      default:
        return null;
    }
  };

  if (error) {
    return (
      <div className="p-4 bg-red-50 text-red-600 rounded-lg">
        {error}
      </div>
    );
  }

  return (
    <OnboardingContainer steps={ONBOARDING_STEPS} currentStep={currentStep}>
      {isLoading ? (
        <div className="flex items-center justify-center p-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-accent-500" />
        </div>
      ) : (
        renderStep()
      )}
    </OnboardingContainer>
  );
}