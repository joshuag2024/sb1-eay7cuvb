import React from 'react';
import { Filter, Building2, DollarSign, MapPin, Tag, X } from 'lucide-react';

interface DealFiltersProps {
  filters: any;
  onFilterChange: (filters: any) => void;
  showMobile: boolean;
  onCloseMobile: () => void;
}

export function DealFilters({ filters, onFilterChange, showMobile, onCloseMobile }: DealFiltersProps) {
  return (
    <>
      {/* Mobile Backdrop */}
      {showMobile && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onCloseMobile}
        />
      )}

      {/* Filters Panel */}
      <div className={`
        fixed top-16 bottom-0 left-0 w-full sm:w-96 bg-white shadow-lg transform transition-transform duration-300 ease-in-out z-[60]
        lg:static lg:transform-none lg:shadow-neu lg:w-auto lg:rounded-xl lg:border lg:border-neutral-100/50
        lg:top-auto
        ${showMobile ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="h-full overflow-auto lg:overflow-visible lg:h-auto">
          {/* Mobile Header */}
          <div className="bg-white p-4 border-b border-neutral-100 flex justify-between items-center lg:hidden">
            <h2 className="text-lg font-semibold text-primary-500 flex items-center gap-2">
              <Filter className="w-5 h-5 text-accent-500" />
              Filters
            </h2>
            <button
              onClick={onCloseMobile}
              className="p-2 hover:bg-neutral-50 rounded-full transition-colors"
            >
              <X className="w-5 h-5 text-primary-600" />
            </button>
          </div>

          {/* Desktop Header */}
          <div className="hidden lg:flex items-center gap-2 p-4 border-b border-neutral-100">
            <Filter className="w-5 h-5 text-accent-500" />
            <h2 className="font-semibold text-primary-500">Filters</h2>
          </div>

          {/* Filter Content */}
          <div className="p-4 space-y-6">
            <div>
              <label className="block text-sm font-medium text-primary-600 mb-2">
                <DollarSign className="w-4 h-4 inline mr-1 text-accent-500" />
                Price Range
              </label>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  placeholder="Min"
                  className="p-3 border rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
                  onChange={(e) => onFilterChange({ minPrice: e.target.value })}
                />
                <input
                  type="number"
                  placeholder="Max"
                  className="p-3 border rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
                  onChange={(e) => onFilterChange({ maxPrice: e.target.value })}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-primary-600 mb-2">
                <Building2 className="w-4 h-4 inline mr-1 text-accent-500" />
                Property Type
              </label>
              <select
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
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
              <label className="block text-sm font-medium text-primary-600 mb-2">
                <MapPin className="w-4 h-4 inline mr-1 text-accent-500" />
                Location
              </label>
              <input
                type="text"
                placeholder="City or State"
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
                onChange={(e) => onFilterChange({ location: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-primary-600 mb-2">
                <Tag className="w-4 h-4 inline mr-1 text-accent-500" />
                Tags
              </label>
              <div className="space-y-2">
                {['Off Market', 'Motivated Seller', 'BRRRR', 'Fix & Flip'].map((tag) => (
                  <label key={tag} className="flex items-center">
                    <input
                      type="checkbox"
                      className="mr-2"
                      onChange={(e) => {
                        const currentTags = filters.tags || [];
                        const newTags = e.target.checked
                          ? [...currentTags, tag]
                          : currentTags.filter((t: string) => t !== tag);
                        onFilterChange({ tags: newTags });
                      }}
                    />
                    {tag}
                  </label>
                ))}
              </div>
            </div>

            {/* Reset Filters Button */}
            <button
              onClick={() => onFilterChange({ reset: true })}
              className="w-full bg-neutral-50 text-primary-600 py-2 rounded-lg hover:bg-neutral-100 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        </div>
      </div>
    </>
  );
}