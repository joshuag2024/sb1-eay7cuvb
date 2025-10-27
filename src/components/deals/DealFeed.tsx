import React, { useState } from 'react';
import { DealCard } from './DealCard';
import { DealFilters } from './DealFilters';
import { useDealFeed } from '../../hooks/useDealFeed';

export function DealFeed() {
  const { deals, loading, filters, updateFilters } = useDealFeed();
  const [showFilters, setShowFilters] = useState(false);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      {/* Filters - Collapsible on mobile */}
      <div className={`lg:col-span-1 ${showFilters ? 'block' : 'hidden lg:block'}`}>
        <DealFilters filters={filters} onFilterChange={updateFilters} />
      </div>

      {/* Deal Grid */}
      <div className="lg:col-span-3">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {loading ? (
            <div className="col-span-full text-center py-8">Loading deals...</div>
          ) : (
            deals.map(deal => (
              <DealCard key={deal.id} deal={deal} />
            ))
          )}
        </div>
      </div>
    </div>
  );
}