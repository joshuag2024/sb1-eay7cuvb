import React, { useState } from 'react';
import { Heart, MessageSquare, Share2, Bookmark } from 'lucide-react';
import { ImageCarousel } from '../shared/ImageCarousel';
import type { Deal } from '../../types/deal';

interface DealCardProps {
  deal: Deal;
}

export function DealCard({ deal }: DealCardProps) {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <ImageCarousel images={deal.images} />
      
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-semibold">{deal.title}</h3>
          <span className="text-green-600 font-semibold">
            ${deal.price.toLocaleString()}
          </span>
        </div>

        <div className="flex items-center text-sm text-gray-600 mb-3">
          <span className="mr-2">{deal.location.city}, {deal.location.state}</span>
          <span className="mr-2">•</span>
          <span>{deal.propertyType}</span>
        </div>

        <div className="flex items-center mb-4">
          <div className="bg-blue-50 text-blue-600 px-2 py-1 rounded-full text-sm">
            {deal.roi}% ROI
          </div>
        </div>

        <div className="flex items-center justify-between pt-3 border-t">
          <div className="flex space-x-4">
            <button 
              onClick={() => setLiked(!liked)}
              className={`flex items-center ${liked ? 'text-red-500' : 'text-gray-600'}`}
            >
              <Heart className="w-5 h-5" />
              <span className="ml-1 text-sm">{deal.metrics.likes}</span>
            </button>
            
            <button className="flex items-center text-gray-600">
              <MessageSquare className="w-5 h-5" />
              <span className="ml-1 text-sm">{deal.engagement.comments.length}</span>
            </button>
            
            <button className="flex items-center text-gray-600">
              <Share2 className="w-5 h-5" />
            </button>
          </div>

          <button 
            onClick={() => setSaved(!saved)}
            className={`${saved ? 'text-blue-600' : 'text-gray-600'}`}
          >
            <Bookmark className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}