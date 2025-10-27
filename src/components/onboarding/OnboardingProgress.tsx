import React from 'react';

interface OnboardingProgressProps {
  steps: Array<{ title: string }>;
  currentStep: number;
}

export function OnboardingProgress({ steps, currentStep }: OnboardingProgressProps) {
  return (
    <div className="mb-8">
      <div className="flex justify-between mb-2">
        {steps.slice(0, -1).map((step, index) => (
          <div
            key={step.title}
            className={`text-sm font-medium ${
              currentStep >= index 
                ? 'text-accent-500' 
                : 'text-primary-300'
            }`}
          >
            {step.title}
          </div>
        ))}
      </div>
      <div className="h-2 bg-primary-100 rounded-full">
        <div
          className="h-full bg-accent-500 rounded-full transition-all duration-500"
          style={{
            width: `${(currentStep / (steps.length - 1)) * 100}%`,
          }}
        />
      </div>
    </div>
  );
}