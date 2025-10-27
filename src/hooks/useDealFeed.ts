import { useState, useCallback, useEffect } from 'react';
import { UnifiedService } from '../services/unified/unifiedService';
import type { Deal, DealPreferencesData } from '../types/deal';

export function useDealFeed() {
  const [deals, setDeals] = useState<Deal[]>([]);
  const [currentDeal, setCurrentDeal] = useState<Deal | null>(null);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<any>({});
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);
  const [preferences, setPreferences] = useState<DealPreferencesData>({
    priceRange: { min: 100000, max: 1000000 },
    propertyTypes: ['single-family', 'multi-family'],
    locationRadius: 50,
    minRoi: 8
  });

  // Initial load
  useEffect(() => {
    const loadDeals = async () => {
      try {
        setLoading(true);
        const fetchedDeals = await UnifiedService.getDeals(filters);
        setDeals(fetchedDeals);
        if (fetchedDeals.length > 0) {
          setCurrentDeal(fetchedDeals[0]);
        }
        setHasMore(fetchedDeals.length >= 10); // Assuming 10 per page
      } catch (error) {
        console.error('Failed to load deals:', error);
      } finally {
        setLoading(false);
      }
    };

    loadDeals();
  }, [filters]);

  const updateFilters = useCallback((newFilters: any) => {
    if (newFilters.reset) {
      setFilters({});
    } else {
      setFilters(prev => ({ ...prev, ...newFilters }));
    }
    setPage(1); // Reset pagination when filters change
  }, []);

  const loadMore = useCallback(async () => {
    if (!hasMore || loading) return;

    setLoading(true);
    try {
      const nextPage = page + 1;
      const moreDeals = await UnifiedService.getDeals({ ...filters, page: nextPage });
      
      if (moreDeals.length > 0) {
        setDeals(prev => [...prev, ...moreDeals]);
        setPage(nextPage);
      } else {
        setHasMore(false);
      }
    } catch (error) {
      console.error('Failed to load more deals:', error);
    } finally {
      setLoading(false);
    }
  }, [hasMore, loading, page, filters]);

  const handleSwipe = useCallback((direction: 'left' | 'right') => {
    console.log(`Swiped ${direction} on deal:`, currentDeal?.id);
    
    // Move to next deal
    const currentIndex = deals.findIndex(deal => deal.id === currentDeal?.id);
    if (currentIndex >= 0 && currentIndex < deals.length - 1) {
      setCurrentDeal(deals[currentIndex + 1]);
    } else if (deals.length > 0 && currentIndex === deals.length - 1) {
      // We've reached the end, load more or reset
      if (hasMore) {
        loadMore();
      } else {
        setCurrentDeal(null);
      }
    }
  }, [currentDeal, deals, hasMore, loadMore]);

  const updatePreferences = useCallback((newPreferences: Partial<DealPreferencesData>) => {
    setPreferences(prev => ({
      ...prev,
      ...newPreferences
    }));
    
    // Optionally update filters based on preferences
    if (newPreferences.priceRange) {
      updateFilters({
        minPrice: newPreferences.priceRange.min,
        maxPrice: newPreferences.priceRange.max
      });
    }
    
    if (newPreferences.minRoi !== undefined) {
      updateFilters({ minRoi: newPreferences.minRoi });
    }
  }, [updateFilters]);

  return {
    deals,
    currentDeal,
    loading,
    filters,
    hasMore,
    preferences,
    updateFilters,
    loadMore,
    handleSwipe,
    updatePreferences
  };
}