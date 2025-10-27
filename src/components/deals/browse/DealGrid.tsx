import React, { useRef, useCallback } from 'react';
import { DealCard } from '../card/DealCard';
import { VirtualizedList } from '../../shared/VirtualizedList';
import type { Deal } from '../../../types/deal';

interface DealGridProps {
  deals: Deal[];
  loading: boolean;
  onLoadMore: () => void;
  useVirtualization?: boolean;
  layout?: 'grid' | 'vertical-scroll';
}

export function DealGrid({ deals, loading, onLoadMore, useVirtualization = false, layout = 'grid' }: DealGridProps) {
  const observer = useRef<IntersectionObserver>();
  const ITEM_HEIGHT = 400; // Approximate height of DealCard
  const CONTAINER_HEIGHT = 800; // Height of the container
  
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

  // Vertical scroll layout for single deal focus
  if (layout === 'vertical-scroll') {
    return (
      <div className="space-y-8">
        {/* Deals in vertical scroll */}
        <div className="space-y-8">
          {deals.map((deal, index) => (
            <div
              key={deal.id}
              ref={index === deals.length - 1 ? lastDealRef : undefined}
              className="w-full"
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

  // Use virtualization for large datasets
  if (useVirtualization && deals.length > 30) {
    return (
      <div className="space-y-6">
        {/* Virtualized Deals Grid */}
        <VirtualizedList
          items={deals}
          itemHeight={ITEM_HEIGHT}
          containerHeight={CONTAINER_HEIGHT}
          renderItem={(deal, index) => (
            <div
              className="p-3"
              ref={index === deals.length - 1 ? lastDealRef : undefined}
            >
              <DealCard deal={deal} />
            </div>
          )}
          className="border rounded-lg"
        />

        {/* Loading State */}
        {loading && (
          <div className="text-center py-8">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-accent-500 border-t-transparent" />
          </div>
        )}
      </div>
    );
  }
  return (
    <div className="space-y-6">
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