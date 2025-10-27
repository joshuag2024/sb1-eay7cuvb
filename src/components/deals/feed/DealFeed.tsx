import React, { useRef, useCallback } from 'react';
import { DealCard } from '../card/DealCard';
import { Filter } from 'lucide-react';
import type { Deal } from '../../../types/deal';

interface DealFeedProps {
  deals: Deal[];
  loading: boolean;
  onLoadMore: () => void;
  onToggleFilters: () => void;
}

export function DealFeed({ deals, loading, onLoadMore, onToggleFilters }: DealFeedProps) {
  const observer = useRef<IntersectionObserver>();
  const lastDealRef = useCallback((node: HTMLDivElement | null) => {
    if (loading) return;
    
    if (observer.current) {
      observer.current.disconnect();
    }

    observer.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        onLoadMore();
      }
    });

    if (node) {
      observer.current.observe(node);
    }
  }, [loading, onLoadMore]);

  return (
    <div className="space-y-6">
      {/* Mobile Filter Toggle */}
      <button
        onClick={onToggleFilters}
        className="lg:hidden flex items-center gap-2 text-primary-600 hover:text-accent-500"
      >
        <Filter className="w-5 h-5" />
        Show Filters
      </button>

      {/* Deals Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {deals.map((deal, index) => (
          <div
            key={deal.id}
            ref={index === deals.length - 1 ? lastDealRef : undefined}
          >
            <DealCard deal={deal} />
          </div>
        ))}
      </div>

      {/* Loading State */}
      {loading && (
        <div className="text-center py-8">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-accent-500 border-t-transparent" />
        </div>
      )}

      {/* Empty State */}
      {!loading && deals.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">No deals found matching your criteria.</p>
        </div>
      )}
    </div>
  );
}