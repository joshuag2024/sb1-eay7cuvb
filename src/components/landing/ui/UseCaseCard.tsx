import React from 'react';
import { UseCase } from '../types';

interface UseCaseCardProps {
  useCase: UseCase;
}

export function UseCaseCard({ useCase }: UseCaseCardProps) {
  const Icon = useCase.icon;
  
  return (
    <div className="text-center">
      <Icon className="w-12 h-12 text-accent-500 mx-auto mb-4" />
      <h3 className="text-xl font-semibold text-primary-500 mb-2">
        {useCase.role}
      </h3>
      <p className="text-primary-600">
        {useCase.description}
      </p>
    </div>
  );
}