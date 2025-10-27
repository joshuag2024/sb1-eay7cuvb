import React from 'react';
import { Building2, DollarSign, MapPin, TrendingUp } from 'lucide-react';
import type { DealPreferencesData } from '../../../types/deal';

interface DealPreferencesProps {
  preferences: DealPreferencesData;
  onUpdate: (preferences: Partial<DealPreferencesData>) => void;
}

export function DealPreferences({ preferences, onUpdate }: DealPreferencesProps) {
  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-primary-600 mb-2">
          <DollarSign className="w-4 h-4 inline mr-1 text-accent-500" />
          Price Range: ${preferences.priceRange.min.toLocaleString()} - ${preferences.priceRange.max.toLocaleString()}
        </label>
        <div className="space-y-4">
          <input
            type="range"
            min="0"
            max="10000000"
            step="50000"
            value={preferences.priceRange.min}
            onChange={(e) => onUpdate({
              priceRange: { ...preferences.priceRange, min: parseInt(e.target.value) }
            })}
            className="w-full accent-accent-500"
          />
          <input
            type="range"
            min="0"
            max="10000000"
            step="50000"
            value={preferences.priceRange.max}
            onChange={(e) => onUpdate({
              priceRange: { ...preferences.priceRange, max: parseInt(e.target.value) }
            })}
            className="w-full accent-accent-500"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-primary-600 mb-2">
          <Building2 className="w-4 h-4 inline mr-1 text-accent-500" />
          Property Types
        </label>
        <div className="space-y-2">
          {['Single Family', 'Multi Family', 'Commercial', 'Land'].map(type => (
            <label key={type} className="flex items-center">
              <input
                type="checkbox"
                checked={preferences.propertyTypes.includes(type)}
                onChange={(e) => {
                  const types = e.target.checked
                    ? [...preferences.propertyTypes, type]
                    : preferences.propertyTypes.filter(t => t !== type);
                  onUpdate({ propertyTypes: types });
                }}
                className="mr-2"
              />
              {type}
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-primary-600 mb-2">
          <MapPin className="w-4 h-4 inline mr-1 text-accent-500" />
          Location Radius: {preferences.locationRadius} miles
        </label>
        <input
          type="range"
          min="10"
          max="500"
          step="10"
          value={preferences.locationRadius}
          onChange={(e) => onUpdate({
            locationRadius: parseInt(e.target.value)
          })}
          className="w-full accent-accent-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-primary-600 mb-2">
          <TrendingUp className="w-4 h-4 inline mr-1 text-accent-500" />
          Minimum ROI: {preferences.minRoi}%
        </label>
        <input
          type="range"
          min="0"
          max="50"
          step="1"
          value={preferences.minRoi}
          onChange={(e) => onUpdate({
            minRoi: parseInt(e.target.value)
          })}
          className="w-full accent-accent-500"
        />
      </div>
    </div>
  );
}