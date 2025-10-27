import React from 'react';
import type { Deal } from '../../../types/deal';

interface DealInfoProps {
  deal: Deal;
}

export function DealInfo({ deal }: DealInfoProps) {
  return (
    <>
      <div className="flex items-center text-sm text-primary-600 mb-3">
        <span className="mr-2">{deal.location.city}, {deal.location.state}</span>
        <span className="mr-2">•</span>
        <span>{deal.propertyType}</span>
      </div>

      <div className="flex items-center mb-4">
        <div className="bg-accent-50 text-accent-600 px-2 py-1 rounded-full text-sm font-medium">
          {deal.roi}% ROI
        </div>
      </div>
    </>
  );
}