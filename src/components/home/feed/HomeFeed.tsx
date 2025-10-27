import React, { useState } from 'react';
import { FeedFilters } from './FeedFilters';
import { FeedPost } from '../../feed/FeedPost';
import { useFeed } from '../../../hooks/useFeed';
import { MatchmakingBanner } from '../matchmaking/MatchmakingBanner';
import { useAuth } from '../../../contexts/AuthContext';

export function HomeFeed() {
  const { posts, loading, handleLike, handleComment, handleShare } = useFeed();
  const [activeFilter, setActiveFilter] = useState('all');
  const { toggleDeals, toggleMessages } = useAuth();

  const handleFilterChange = (filter: string) => {
    setActiveFilter(filter);
    switch (filter) {
      case 'deals':
        toggleDeals();
        break;
      case 'messages':
        toggleMessages();
        break;
      default:
        // 'all' and 'network' are handled within the feed
        break;
    }
  };

  return (
    <div className="space-y-6">
      <div className="overflow-hidden">
        <MatchmakingBanner />
      </div>
      <div className="overflow-x-auto -mx-4 px-4">
        <FeedFilters activeFilter={activeFilter} onFilterChange={handleFilterChange} />
      </div>
      
      <div className="space-y-4">
        {loading ? (
          <div className="text-center py-8">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-accent-500 border-t-transparent" />
          </div>
        ) : (
          posts.map((post) => (
            <FeedPost
              key={post.id}
              deal={post}
              onLike={handleLike}
              onComment={handleComment}
              onShare={handleShare}
            />
          ))
        )}
      </div>
    </div>
  );
}