import { useState, useCallback, useEffect } from 'react';
import { UnifiedService } from '../services/unified/unifiedService';
import type { Deal } from '../types/deal';

export function useFeed() {
  const [posts, setPosts] = useState<Deal[]>([]);
  const [loading, setLoading] = useState(true);

  // Load initial posts
  useEffect(() => {
    const loadPosts = async () => {
      try {
        setLoading(true);
        const deals = await UnifiedService.getDeals();
        setPosts(deals);
      } catch (error) {
        console.error('Failed to load feed:', error);
      } finally {
        setLoading(false);
      }
    };
    
    loadPosts();
  }, []);

  const handleLike = useCallback(async (dealId: string) => {
    try {
      await UnifiedService.likeDeal(dealId, 'current-user');
      setPosts(prev => prev.map(post => {
        if (post.id === dealId) {
          return {
            ...post,
            metrics: {
              ...post.metrics,
              likes: post.metrics.likes + 1
            },
            engagement: {
              ...post.engagement,
              likes: [...post.engagement.likes, 'current-user']
            }
          };
        }
        return post;
      }));
    } catch (error) {
      console.error('Failed to like post:', error);
    }
  }, []);

  const handleComment = useCallback((dealId: string) => {
    // In a real implementation, this would open a comment modal
    console.log('Comment on deal:', dealId);
  }, []);

  const handleShare = useCallback(async (dealId: string) => {
    try {
      // In a real implementation, this would open a share dialog
      console.log('Share deal:', dealId);
      
      // Update UI optimistically
      setPosts(prev => prev.map(post => {
        if (post.id === dealId) {
          return {
            ...post,
            metrics: {
              ...post.metrics,
              shares: post.metrics.shares + 1
            }
          };
        }
        return post;
      }));
    } catch (error) {
      console.error('Failed to share post:', error);
    }
  }, []);

  return {
    posts,
    loading,
    handleLike,
    handleComment,
    handleShare
  };
}