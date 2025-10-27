import React, { useState } from 'react';
import { ArrowLeft, Filter } from 'lucide-react';
import { useAuth } from '../../../contexts/AuthContext';
import { DealGrid } from './DealGrid';
import { DealFilters } from './DealFilters';
import { useDealFeed } from '../../../hooks/useDealFeed';

export function DealBrowser() {
  const { toggleDeals } = useAuth();
  const { deals, loading, filters, updateFilters, loadMore } = useDealFeed();
  const [showFilters, setShowFilters] = useState(false);

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <div className="bg-gradient-primary shadow-sm sticky top-0 z-40">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <button
              onClick={toggleDeals}
              className="flex items-center text-white hover:text-accent-500 transition-colors"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to Home
            </button>

            {/* Mobile Filter Toggle */}
            <button
              onClick={() => setShowFilters(true)}
              className="lg:hidden flex items-center gap-2 text-white hover:text-accent-500 transition-colors"
            >
              <Filter className="w-5 h-5" />
              Filters
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Centered Single Deal Layout */}
        <div className="max-w-md mx-auto">
          <DealGrid 
            deals={deals} 
            loading={loading}
            onLoadMore={loadMore}
            useVirtualization={false}
            layout="vertical-scroll"
          />
        </div>
      </div>

      {/* Filters Panel */}
      <DealFilters 
        filters={filters} 
        onFilterChange={updateFilters}
        showMobile={showFilters}
        onCloseMobile={() => setShowFilters(false)}
      />
    </div>
  );
}