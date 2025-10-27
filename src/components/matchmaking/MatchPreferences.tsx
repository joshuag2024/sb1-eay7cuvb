import React from 'react';
import { Sliders, Building2, DollarSign, MapPin, Tag } from 'lucide-react';
import type { MatchPreferencesData } from '../../types/matchmaking';

interface MatchPreferencesProps {
  preferences: MatchPreferencesData;
  onUpdate: (preferences: Partial<MatchPreferencesData>) => void;
}

export function MatchPreferences({ preferences, onUpdate }: MatchPreferencesProps) {
  // Ensure all values have defaults
  const {
    dealSize = { min: 100000, max: 1000000 },
    propertyTypes = [],
    locationRadius = 50,
    minResponseRate = 70
  } = preferences;

  return (
    <div className="bg-white p-6 rounded-xl shadow-neu">
      <div className="flex items-center gap-2 mb-6">
        <Sliders className="w-5 h-5 text-accent-500" />
        <h3 className="font-semibold text-primary-500">Match Preferences</h3>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-primary-600 mb-2">
            <DollarSign className="w-4 h-4 inline mr-1 text-accent-500" />
            Deal Size Range
          </label>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="number"
              placeholder="Min"
              value={dealSize.min}
              onChange={(e) => onUpdate({
                dealSize: { ...dealSize, min: Number(e.target.value) }
              })}
              className="p-3 border rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
            />
            <input
              type="number"
              placeholder="Max"
              value={dealSize.max}
              onChange={(e) => onUpdate({
                dealSize: { ...dealSize, max: Number(e.target.value) }
              })}
              className="p-3 border rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-primary-600 mb-2">
            <Building2 className="w-4 h-4 inline mr-1 text-accent-500" />
            Property Types
          </label>
          <select
            multiple
            value={propertyTypes}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
            onChange={(e) => {
              const selected = Array.from(e.target.selectedOptions, option => option.value);
              onUpdate({ propertyTypes: selected });
            }}
          >
            <option value="single-family">Single Family</option>
            <option value="multi-family">Multi Family</option>
            <option value="commercial">Commercial</option>
            <option value="land">Land</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-primary-600 mb-2">
            <MapPin className="w-4 h-4 inline mr-1 text-accent-500" />
            Location Radius (miles)
          </label>
          <div className="flex items-center gap-4">
            <input
              type="range"
              min="10"
              max="100"
              step="10"
              value={locationRadius}
              onChange={(e) => onUpdate({
                locationRadius: Number(e.target.value)
              })}
              className="w-full accent-accent-500"
            />
            <span className="text-sm text-primary-600 min-w-[3rem]">
              {locationRadius}
            </span>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-primary-600 mb-2">
            Minimum Response Rate
          </label>
          <div className="flex items-center gap-4">
            <input
              type="range"
              min="0"
              max="100"
              step="5"
              value={minResponseRate}
              onChange={(e) => onUpdate({
                minResponseRate: Number(e.target.value)
              })}
              className="w-full accent-accent-500"
            />
            <span className="text-sm text-primary-600 min-w-[3rem]">
              {minResponseRate}%
            </span>
          </div>
        </div>
      </div>

      <div className="mt-6 pt-6 border-t border-neutral-100">
        <button
          onClick={() => onUpdate({
            dealSize: { min: 100000, max: 1000000 },
            propertyTypes: [],
            locationRadius: 50,
            minResponseRate: 70
          })}
          className="w-full bg-accent-500 text-white py-3 rounded-lg hover:bg-accent-600 transition-all transform hover:scale-105"
        >
          Reset Preferences
        </button>
      </div>
    </div>
  );
}