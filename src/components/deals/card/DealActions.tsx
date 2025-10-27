import React, { useState } from 'react';
import { Heart, MessageSquare, Share2, Bookmark } from 'lucide-react';
import type { Deal } from '../../../types/deal';

interface DealActionsProps {
  deal: Deal;
}

export function DealActions({ deal }: DealActionsProps) {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);

  return (
    <div className="flex items-center justify-between pt-3 border-t">
      <div className="flex space-x-4">
        <button 
          onClick={() => setLiked(!liked)}
          className={`flex items-center ${liked ? 'text-red-500' : 'text-primary-400 hover:text-primary-500'}`}
        >
          <Heart className="w-5 h-5" />
          <span className="ml-1 text-sm">{deal.metrics.likes}</span>
        </button>
        
        <button className="flex items-center text-primary-400 hover:text-primary-500">
          <MessageSquare className="w-5 h-5" />
          <span className="ml-1 text-sm">{deal.engagement.comments.length}</span>
        </button>
        
        <button className="flex items-center text-primary-400 hover:text-primary-500">
          <Share2 className="w-5 h-5" />
        </button>
      </div>

      <button 
        onClick={() => setSaved(!saved)}
        className={`${saved ? 'text-primary-500' : 'text-primary-400 hover:text-primary-500'}`}
      >
        <Bookmark className="w-5 h-5" />
      </button>
    </div>
  );
}