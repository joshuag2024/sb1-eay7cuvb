import React, { useRef, useCallback } from 'react';
import { Filter, Loader, FileText } from 'lucide-react';
import { PublicRecordCard } from './PublicRecordCard';
import { VirtualizedList } from '../shared/VirtualizedList';
import type { PublicRecord } from '../../types/publicRecords';

interface PublicRecordsListProps {
  records: PublicRecord[];
  loading: boolean;
  hasMore: boolean;
  onLoadMore: () => void;
  onToggleFilters: () => void;
  useVirtualization?: boolean;
}

export function PublicRecordsList({ 
  records, 
  loading, 
  hasMore, 
  onLoadMore, 
  onToggleFilters,
  useVirtualization = false
}: PublicRecordsListProps) {
  const observer = useRef<IntersectionObserver>();
  const ITEM_HEIGHT = 300; // Approximate height of PublicRecordCard
  const CONTAINER_HEIGHT = 800; // Height of the container
  
  const lastRecordRef = useCallback((node: HTMLDivElement | null) => {
    if (loading) return;
    
    if (observer.current) {
      observer.current.disconnect();
    }

    observer.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && hasMore) {
        onLoadMore();
      }
    });

    if (node) {
      observer.current.observe(node);
    }
  }, [loading, hasMore, onLoadMore]);

  const handleSave = (recordId: string) => {
    console.log('Save record:', recordId);
    // TODO: Implement save functionality
  };

  const handleContact = (recordId: string) => {
    console.log('Contact for record:', recordId);
    // TODO: Implement contact functionality
  };

  const handleShare = (recordId: string) => {
    console.log('Share record:', recordId);
    // TODO: Implement share functionality
  };

  // Use virtualization for large datasets
  if (useVirtualization && records.length > 50) {
    return (
      <div className="space-y-6">
        {/* Mobile Filter Toggle */}
        <button
          onClick={onToggleFilters}
          className="lg:hidden flex items-center gap-2 text-primary-600 hover:text-accent-500 transition-colors"
        >
          <Filter className="w-5 h-5" />
          Show Filters
        </button>

        {/* Virtualized Records List */}
        <VirtualizedList
          items={records}
          itemHeight={ITEM_HEIGHT}
          containerHeight={CONTAINER_HEIGHT}
          renderItem={(record, index) => (
            <div
              className="p-2"
              ref={index === records.length - 1 ? lastRecordRef : undefined}
            >
              <PublicRecordCard
                record={record}
                onSave={handleSave}
                onContact={handleContact}
                onShare={handleShare}
              />
            </div>
          )}
          className="border rounded-lg"
        />

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center py-8">
            <div className="flex items-center gap-2 text-primary-600">
              <Loader className="w-5 h-5 animate-spin" />
              Loading records...
            </div>
          </div>
        )}
      </div>
    );
  }
  return (
    <div className="space-y-6">
      {/* Mobile Filter Toggle */}
      <button
        onClick={onToggleFilters}
        className="lg:hidden flex items-center gap-2 text-primary-600 hover:text-accent-500 transition-colors"
      >
        <Filter className="w-5 h-5" />
        Show Filters
      </button>

      {/* Records Grid */}
      <div className="space-y-4">
        {records.map((record, index) => (
          <div
            key={record.id}
            ref={index === records.length - 1 ? lastRecordRef : undefined}
          >
            <PublicRecordCard
              record={record}
              onSave={handleSave}
              onContact={handleContact}
              onShare={handleShare}
            />
          </div>
        ))}
      </div>

      {/* Loading State */}
      {loading && (
        <div className="flex justify-center py-8">
          <div className="flex items-center gap-2 text-primary-600">
            <Loader className="w-5 h-5 animate-spin" />
            Loading records...
          </div>
        </div>
      )}

      {/* Empty State */}
      {!loading && records.length === 0 && (
        <div className="text-center py-12">
          <div className="bg-white rounded-xl shadow-neu p-8">
            <FileText className="w-16 h-16 text-primary-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-primary-500 mb-2">
              No Records Found
            </h3>
            <p className="text-primary-600">
              Try adjusting your search criteria or filters to find more records.
            </p>
          </div>
        </div>
      )}

      {/* End of Results */}
      {!loading && !hasMore && records.length > 0 && (
        <div className="text-center py-4 text-primary-400">
          You've reached the end of the results
        </div>
      )}
    </div>
  );
}