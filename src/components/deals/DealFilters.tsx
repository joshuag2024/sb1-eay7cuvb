import React from 'react';
import { Filter } from 'lucide-react';

interface DealFiltersProps {
  onFilterChange: (filters: any) => void;
}

export function DealFilters({ onFilterChange }: DealFiltersProps) {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md">
      <div className="flex items-center mb-4">
        <Filter className="w-5 h-5 text-blue-600 mr-2" />
        <h3 className="font-semibold">Filters</h3>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Price Range
          </label>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="number"
              placeholder="Min"
              className="p-2 border rounded-lg"
              onChange={(e) => onFilterChange({ minPrice: e.target.value })}
            />
            <input
              type="number"
              placeholder="Max"
              className="p-2 border rounded-lg"
              onChange={(e) => onFilterChange({ maxPrice: e.target.value })}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Property Type
          </label>
          <select
            className="w-full p-2 border rounded-lg"
            onChange={(e) => onFilterChange({ propertyType: e.target.value })}
          >
            <option value="">All Types</option>
            <option value="single-family">Single Family</option>
            <option value="multi-family">Multi Family</option>
            <option value="commercial">Commercial</option>
            <option value="land">Land</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Location
          </label>
          <input
            type="text"
            placeholder="City or State"
            className="w-full p-2 border rounded-lg"
            onChange={(e) => onFilterChange({ location: e.target.value })}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Minimum ROI
          </label>
          <input
            type="number"
            placeholder="Min ROI %"
            className="w-full p-2 border rounded-lg"
            onChange={(e) => onFilterChange({ minRoi: e.target.value })}
          />
        </div>
      </div>
    </div>
  );
}