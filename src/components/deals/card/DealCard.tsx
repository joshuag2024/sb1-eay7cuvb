import React from 'react';
import { Building2, MapPin, TrendingUp, Award } from 'lucide-react';
import { DealActions } from './DealActions';
import { DealMedia } from './DealMedia';
import type { Deal } from '../../../types/deal';

interface DealCardProps {
  deal: Deal;
}

export function DealCard({ deal }: DealCardProps) {
  return (
    <article className="bg-white rounded-xl shadow-neu hover:shadow-lg transition-shadow overflow-hidden w-full max-w-sm mx-auto">
      <DealMedia images={deal.images} />
      
      <div className="p-6 space-y-4">
        {/* Header */}
        <div className="flex justify-between items-start">
          <h3 className="text-lg font-semibold text-primary-500">{deal.title}</h3>
          <span className="text-accent-500 font-semibold">
            ${deal.price.toLocaleString()}
          </span>
        </div>

        {/* Location & Property Type */}
        <div className="flex items-center gap-4 text-sm text-primary-600">
          <div className="flex items-center gap-1">
            <MapPin className="w-4 h-4 text-accent-500" />
            {deal.location.city}, {deal.location.state}
          </div>
          <div className="flex items-center gap-1">
            <Building2 className="w-4 h-4 text-accent-500" />
            {deal.propertyType}
          </div>
        </div>

        {/* ROI & Points */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 bg-accent-50 text-accent-600 px-3 py-1 rounded-full">
            <TrendingUp className="w-4 h-4" />
            {deal.roi}% ROI
          </div>
          <div className="flex items-center gap-1 text-primary-600">
            <Award className="w-4 h-4 text-accent-500" />
            +{deal.metrics.points} pts
          </div>
        </div>

        {/* Tags */}
        {deal.tags && deal.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {deal.tags.map(tag => (
              <span
                key={tag}
                className="px-2 py-1 bg-primary-50 text-primary-600 text-sm rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Actions */}
        <DealActions deal={deal} />
      </div>
    </article>
  );
}