import React from 'react';
import { Feature } from '../types';

interface FeatureCardProps {
  feature: Feature;
}

export function FeatureCard({ feature }: FeatureCardProps) {
  const Icon = feature.icon;
  
  return (
    <div className="bg-white p-8 rounded-xl shadow-neu hover:shadow-lg transition-shadow">
      <Icon className="w-8 h-8 text-accent-500 mb-4" />
      <h3 className="text-xl font-semibold text-primary-500 mb-2">
        {feature.title}
      </h3>
      <p className="text-primary-600">
        {feature.description}
      </p>
    </div>
  );
}