import React, { useState } from 'react';
import { 
  Filter, 
  X, 
  MapPin, 
  FileText, 
  DollarSign, 
  Calendar,
  Building2,
  AlertTriangle,
  TrendingUp
} from 'lucide-react';
import type { PublicRecordFilters, DocumentType, PropertyType } from '../../types/publicRecords';

interface PublicRecordsFiltersProps {
  onFilterChange: (filters: PublicRecordFilters) => void;
  showMobile: boolean;
  onCloseMobile: () => void;
}

const DOCUMENT_TYPES: { value: DocumentType; label: string; color: string }[] = [
  { value: 'foreclosure', label: 'Foreclosure', color: 'text-red-600' },
  { value: 'pre_foreclosure', label: 'Pre-Foreclosure', color: 'text-orange-600' },
  { value: 'nod', label: 'Notice of Default', color: 'text-red-600' },
  { value: 'reo', label: 'REO', color: 'text-purple-600' },
  { value: 'tax_lien', label: 'Tax Lien', color: 'text-yellow-600' },
  { value: 'deed', label: 'Deed', color: 'text-blue-600' },
  { value: 'mortgage', label: 'Mortgage', color: 'text-green-600' },
  { value: 'heloc', label: 'HELOC', color: 'text-blue-600' },
  { value: 'refinance', label: 'Refinance', color: 'text-green-600' },
  { value: 'trust_transfer', label: 'Trust Transfer', color: 'text-indigo-600' },
  { value: 'assignment', label: 'Assignment', color: 'text-gray-600' },
  { value: 'release', label: 'Release', color: 'text-green-600' },
  { value: 'lis_pendens', label: 'Lis Pendens', color: 'text-red-600' }
];

const PROPERTY_TYPES: { value: PropertyType; label: string }[] = [
  { value: 'single_family', label: 'Single Family' },
  { value: 'multi_family', label: 'Multi Family' },
  { value: 'commercial', label: 'Commercial' },
  { value: 'industrial', label: 'Industrial' },
  { value: 'land', label: 'Land' },
  { value: 'condo', label: 'Condo' },
  { value: 'townhouse', label: 'Townhouse' }
];

const TEXAS_COUNTIES = [
  'Harris', 'Dallas', 'Tarrant', 'Bexar', 'Travis', 'Collin', 'Denton',
  'Fort Bend', 'Hidalgo', 'El Paso', 'Montgomery', 'Williamson', 'Galveston',
  'Brazoria', 'Nueces', 'Jefferson', 'McLennan', 'Bell', 'Guadalupe', 'Hays'
];

export function PublicRecordsFilters({ 
  onFilterChange, 
  showMobile, 
  onCloseMobile 
}: PublicRecordsFiltersProps) {
  const [filters, setFilters] = useState<PublicRecordFilters>({});

  const updateFilters = (newFilters: Partial<PublicRecordFilters>) => {
    const updatedFilters = { ...filters, ...newFilters };
    setFilters(updatedFilters);
    onFilterChange(updatedFilters);
  };

  const clearFilters = () => {
    setFilters({});
    onFilterChange({});
  };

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
        fixed top-16 bottom-0 left-0 w-full sm:w-96 bg-white shadow-lg transform transition-transform duration-300 ease-in-out z-50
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
            {/* Counties */}
            <div>
              <label className="block text-sm font-medium text-primary-600 mb-2">
                <MapPin className="w-4 h-4 inline mr-1 text-accent-500" />
                Counties
              </label>
              <select
                multiple
                value={filters.counties || []}
                onChange={(e) => {
                  const selected = Array.from(e.target.selectedOptions, option => option.value);
                  updateFilters({ counties: selected });
                }}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
                size={6}
              >
                {TEXAS_COUNTIES.map(county => (
                  <option key={county} value={county}>{county} County</option>
                ))}
              </select>
            </div>

            {/* Document Types */}
            <div>
              <label className="block text-sm font-medium text-primary-600 mb-2">
                <FileText className="w-4 h-4 inline mr-1 text-accent-500" />
                Document Types
              </label>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {DOCUMENT_TYPES.map(type => (
                  <label key={type.value} className="flex items-center">
                    <input
                      type="checkbox"
                      checked={filters.documentTypes?.includes(type.value) || false}
                      onChange={(e) => {
                        const current = filters.documentTypes || [];
                        const updated = e.target.checked
                          ? [...current, type.value]
                          : current.filter(t => t !== type.value);
                        updateFilters({ documentTypes: updated });
                      }}
                      className="mr-2 text-accent-500 focus:ring-accent-500"
                    />
                    <span className={`text-sm ${type.color}`}>{type.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Property Types */}
            <div>
              <label className="block text-sm font-medium text-primary-600 mb-2">
                <Building2 className="w-4 h-4 inline mr-1 text-accent-500" />
                Property Types
              </label>
              <div className="space-y-2">
                {PROPERTY_TYPES.map(type => (
                  <label key={type.value} className="flex items-center">
                    <input
                      type="checkbox"
                      checked={filters.propertyTypes?.includes(type.value) || false}
                      onChange={(e) => {
                        const current = filters.propertyTypes || [];
                        const updated = e.target.checked
                          ? [...current, type.value]
                          : current.filter(t => t !== type.value);
                        updateFilters({ propertyTypes: updated });
                      }}
                      className="mr-2 text-accent-500 focus:ring-accent-500"
                    />
                    <span className="text-sm text-primary-600">{type.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Amount Range */}
            <div>
              <label className="block text-sm font-medium text-primary-600 mb-2">
                <DollarSign className="w-4 h-4 inline mr-1 text-accent-500" />
                Amount Range
              </label>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  placeholder="Min"
                  value={filters.amountRange?.min || ''}
                  onChange={(e) => updateFilters({
                    amountRange: {
                      ...filters.amountRange,
                      min: e.target.value ? Number(e.target.value) : undefined
                    }
                  })}
                  className="p-3 border rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
                />
                <input
                  type="number"
                  placeholder="Max"
                  value={filters.amountRange?.max || ''}
                  onChange={(e) => updateFilters({
                    amountRange: {
                      ...filters.amountRange,
                      max: e.target.value ? Number(e.target.value) : undefined
                    }
                  })}
                  className="p-3 border rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
                />
              </div>
            </div>

            {/* Date Range */}
            <div>
              <label className="block text-sm font-medium text-primary-600 mb-2">
                <Calendar className="w-4 h-4 inline mr-1 text-accent-500" />
                Recording Date Range
              </label>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="date"
                  value={filters.dateRange?.start?.toISOString().split('T')[0] || ''}
                  onChange={(e) => updateFilters({
                    dateRange: {
                      ...filters.dateRange,
                      start: e.target.value ? new Date(e.target.value) : undefined
                    }
                  })}
                  className="p-3 border rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
                />
                <input
                  type="date"
                  value={filters.dateRange?.end?.toISOString().split('T')[0] || ''}
                  onChange={(e) => updateFilters({
                    dateRange: {
                      ...filters.dateRange,
                      end: e.target.value ? new Date(e.target.value) : undefined
                    }
                  })}
                  className="p-3 border rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
                />
              </div>
            </div>

            {/* Risk Score */}
            <div>
              <label className="block text-sm font-medium text-primary-600 mb-2">
                <AlertTriangle className="w-4 h-4 inline mr-1 text-accent-500" />
                Minimum Risk Score: {filters.riskScoreMin || 0}
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={filters.riskScoreMin || 0}
                onChange={(e) => updateFilters({ riskScoreMin: Number(e.target.value) })}
                className="w-full accent-accent-500"
              />
            </div>

            {/* Opportunity Score */}
            <div>
              <label className="block text-sm font-medium text-primary-600 mb-2">
                <TrendingUp className="w-4 h-4 inline mr-1 text-accent-500" />
                Minimum Opportunity Score: {filters.opportunityScoreMin || 0}
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={filters.opportunityScoreMin || 0}
                onChange={(e) => updateFilters({ opportunityScoreMin: Number(e.target.value) })}
                className="w-full accent-accent-500"
              />
            </div>

            {/* Distressed Only */}
            <div>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={filters.isDistressed || false}
                  onChange={(e) => updateFilters({ isDistressed: e.target.checked })}
                  className="mr-2 text-accent-500 focus:ring-accent-500"
                />
                <span className="text-sm text-primary-600">Distressed properties only</span>
              </label>
            </div>

            {/* Keywords */}
            <div>
              <label className="block text-sm font-medium text-primary-600 mb-2">
                Keywords
              </label>
              <input
                type="text"
                placeholder="Search names, addresses..."
                value={filters.keywords || ''}
                onChange={(e) => updateFilters({ keywords: e.target.value })}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
              />
            </div>

            {/* Clear Filters */}
            <button
              onClick={clearFilters}
              className="w-full bg-neutral-50 text-primary-600 py-2 rounded-lg hover:bg-neutral-100 transition-colors"
            >
              Clear All Filters
            </button>
          </div>
        </div>
      </div>
    </>
  );
}