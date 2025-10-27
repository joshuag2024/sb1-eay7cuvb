import React from 'react';
import { Trophy, Star, TrendingUp } from 'lucide-react';

export function UserProgress() {
  return (
    <div className="bg-gradient-primary rounded-lg p-4 text-white">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex items-center space-x-4">
          <div className="flex items-center">
            <Star className="w-5 h-5 mr-1 text-accent-500" />
            <span className="font-semibold">Level 3</span>
          </div>
          <div className="h-2 w-32 bg-white/20 rounded-full">
            <div className="h-full w-3/4 bg-accent-500 rounded-full" />
          </div>
        </div>
        
        <div className="flex items-center space-x-6">
          <div className="flex items-center">
            <Trophy className="w-5 h-5 mr-1 text-accent-500" />
            <span>1,250 pts</span>
          </div>
          <div className="flex items-center">
            <TrendingUp className="w-5 h-5 mr-1 text-accent-500" />
            <span>5 matches</span>
          </div>
        </div>
      </div>
    </div>
  );
}