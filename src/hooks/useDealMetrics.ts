import { useState, useEffect } from 'react';
import { DealMetricsService } from '../services/deals/dealMetricsService';
import { useAuth } from '../contexts/AuthContext';

export function useDealMetrics(dealId: string) {
  const { user } = useAuth();
  const [liked, setLiked] = useState(false);
  const [shared, setShared] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.id && dealId) {
      loadEngagementStatus();
    }
  }, [user?.id, dealId]);

  const loadEngagementStatus = async () => {
    try {
      const status = await DealMetricsService.getEngagementStatus(dealId, user!.id);
      setLiked(status.liked);
      setShared(status.shared);
    } catch (error) {
      console.error('Failed to load engagement status:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleLike = async () => {
    if (!user?.id) return;
    
    try {
      if (liked) {
        await DealMetricsService.removeEngagement(dealId, user.id, 'like');
      } else {
        await DealMetricsService.trackEngagement(dealId, user.id, 'like');
      }
      setLiked(!liked);
    } catch (error) {
      console.error('Failed to toggle like:', error);
    }
  };

  const handleShare = async () => {
    if (!user?.id) return;
    
    try {
      if (!shared) {
        await DealMetricsService.trackEngagement(dealId, user.id, 'share');
        setShared(true);
      }
    } catch (error) {
      console.error('Failed to track share:', error);
    }
  };

  return {
    liked,
    shared,
    loading,
    toggleLike,
    handleShare
  };
}