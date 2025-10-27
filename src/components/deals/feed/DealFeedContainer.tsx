import React, { useState } from 'react';
import { DealFeed } from './DealFeed';
import { DealFilters } from '../filters/DealFilters';
import { useDealFeed } from '../../../hooks/useDealFeed';
import { ArrowLeft } from 'lucide-react';
import { useAuth } from '../../../contexts/AuthContext';

export function DealFeedContainer() {
  const { deals, loading, filters, updateFilters, loadMore } = useDealFeed();
  const [showFilters, setShowFilters] = useState(false);
  const { toggleDeals } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-primary shadow-sm sticky top-0 z-10">
        <div className="container mx-auto px-4">
          <div className="flex items-center h-16">
            <button
              onClick={toggleDeals}
              className="flex items-center text-white hover:text-accent-500 transition-colors"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to Home
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Filters - Sticky on desktop, collapsible on mobile */}
          <aside className="lg:col-span-1">
            <div className="sticky top-20">
              <DealFilters 
                filters={filters} 
                onFilterChange={updateFilters}
                showMobile={showFilters}
                onCloseMobile={() => setShowFilters(false)}
              />
            </div>
          </aside>

          {/* Deal Feed */}
          <main className="lg:col-span-3">
            <DealFeed 
              deals={deals} 
              loading={loading}
              onLoadMore={loadMore}
              onToggleFilters={() => setShowFilters(!showFilters)}
            />
          </main>
        </div>
      </div>
    </div>
  );
}