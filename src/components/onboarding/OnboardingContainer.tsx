import React from 'react';
import { OnboardingProgress } from './OnboardingProgress';

interface OnboardingContainerProps {
  children: React.ReactNode;
  steps: Array<{ title: string }>;
  currentStep: number;
}

export function OnboardingContainer({ children, steps, currentStep }: OnboardingContainerProps) {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <OnboardingProgress steps={steps} currentStep={currentStep} />
        {children}
      </div>
    </div>
  );
}