import React from 'react';
import { Building2, MapPin, DollarSign, TrendingUp } from 'lucide-react';
import { useSwipe } from '../../../hooks/useSwipe';
import type { Deal } from '../../../types/deal';
import { formatCurrency } from '../../../utils/formatters';

interface DealCardProps {
  deal: Deal;
  onSwipe: (direction: 'left' | 'right') => void;
}

export function DealCard({ deal, onSwipe }: DealCardProps) {
  const { elementRef, style, handlers } = useSwipe({
    onSwipeLeft: () => onSwipe('left'),
    onSwipeRight: () => onSwipe('right'),
  });

  return (
    <div 
      ref={elementRef}
      style={style}
      {...handlers}
      className="relative w-full max-w-sm mx-auto bg-white rounded-xl shadow-neu overflow-hidden transform transition-transform touch-none hover:shadow-lg border border-neutral-100"
    >
      {/* Deal Image with Gradient Overlay */}
      <div className="relative h-56">
        <img
          src={deal.images[0] || 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11'}
          alt={deal.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/30" />
        
        {/* Price Badge */}
        <div className="absolute top-2 right-2">
          <div className="bg-accent-500/90 text-white px-3 py-1 rounded-full text-sm shadow-lg">
            {formatCurrency(deal.price)}
          </div>
        </div>

        {/* Title */}
        <div className="absolute bottom-2 left-2 right-2 text-white">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">{deal.title}</h3>
            <span className="text-xs bg-primary-500/80 px-2 py-1 rounded-full">
              {deal.propertyType}
            </span>
          </div>
        </div>
      </div>

      {/* Deal Details */}
      <div className="p-4 space-y-4">
        {/* Location & ROI */}
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div className="flex items-center text-primary-600">
            <MapPin className="w-4 h-4 mr-1 text-accent-500" />
            {deal.location.city}, {deal.location.state}
          </div>
          <div className="flex items-center text-primary-600">
            <TrendingUp className="w-4 h-4 mr-1 text-accent-500" />
            {deal.roi}% ROI
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-primary-600 line-clamp-3">
          {deal.description}
        </p>

        {/* Tags */}
        {deal.tags && deal.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {deal.tags.map(tag => (
              <span
                key={tag}
                className="px-2 py-0.5 bg-accent-50 text-accent-600 text-xs rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Actions */}
        <div className="flex justify-between pt-2">
          <button
            onClick={() => onSwipe('left')}
            className="w-24 py-1.5 text-sm text-primary-600 rounded-lg hover:bg-neutral-50 transition-colors"
          >
            Skip
          </button>
          <button
            onClick={() => onSwipe('right')}
            className="w-24 py-1.5 text-sm bg-accent-500 text-white rounded-lg hover:bg-accent-600 transition-colors"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}