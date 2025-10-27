import React from 'react';
import { Heart, Share2, MessageCircle } from 'lucide-react';
import type { Deal } from '../../types/deal';

interface FeedPostProps {
  deal: Deal;
  onLike: (dealId: string) => void;
  onComment: (dealId: string) => void;
  onShare: (dealId: string) => void;
}

export function FeedPost({ deal, onLike, onComment, onShare }: FeedPostProps) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden mb-4">
      {deal.images.length > 0 && (
        <img
          src={deal.images[0]}
          alt={deal.title}
          className="w-full h-64 object-cover"
        />
      )}
      
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-semibold">{deal.title}</h3>
          <span className="text-green-600 font-semibold">
            ${deal.price.toLocaleString()}
          </span>
        </div>
        
        <p className="text-gray-600 mb-4">{deal.description}</p>
        
        <div className="flex items-center text-sm text-gray-500 mb-4">
          <span className="mr-4">{deal.location.city}, {deal.location.state}</span>
          <span className="mr-4">{deal.propertyType}</span>
          <span>ROI: {deal.roi}%</span>
        </div>
        
        <div className="flex items-center justify-between pt-4 border-t">
          <button
            onClick={() => onLike(deal.id)}
            className="flex items-center text-gray-600 hover:text-blue-600"
          >
            <Heart className="w-5 h-5 mr-1" />
            <span>{deal.metrics.likes}</span>
          </button>
          
          <button
            onClick={() => onComment(deal.id)}
            className="flex items-center text-gray-600 hover:text-blue-600"
          >
            <MessageCircle className="w-5 h-5 mr-1" />
            <span>{deal.engagement.comments.length}</span>
          </button>
          
          <button
            onClick={() => onShare(deal.id)}
            className="flex items-center text-gray-600 hover:text-blue-600"
          >
            <Share2 className="w-5 h-5 mr-1" />
            <span>{deal.metrics.shares}</span>
          </button>
        </div>
      </div>
    </div>
  );
}