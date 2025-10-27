import React from 'react';
import { Deal } from '../../types/deal';
import { FeedPost } from '../feed/FeedPost';

interface DealGridProps {
  deals: Deal[];
  onLike: (dealId: string) => void;
  onComment: (dealId: string) => void;
  onShare: (dealId: string) => void;
}

export function DealGrid({ deals, onLike, onComment, onShare }: DealGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {deals.map((deal) => (
        <FeedPost
          key={deal.id}
          deal={deal}
          onLike={onLike}
          onComment={onComment}
          onShare={onShare}
        />
      ))}
    </div>
  );
}