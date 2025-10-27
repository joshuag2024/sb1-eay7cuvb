import React from 'react';
import { TrendingUp, Users, Star } from 'lucide-react';

interface MatchmakingStatsProps {
  stats: {
    matches: number;
    responseRate: number;
    level: number;
  };
}

export function MatchmakingStats({ stats }: MatchmakingStatsProps) {
  return (
    <div className="flex items-center gap-4 text-sm text-primary-600">
      <div className="flex items-center gap-1">
        <Users className="w-4 h-4 text-accent-500" />
        <span>{stats.matches} matches</span>
      </div>
      <div className="flex items-center gap-1">
        <TrendingUp className="w-4 h-4 text-accent-500" />
        <span>{stats.responseRate}% response rate</span>
      </div>
      <div className="flex items-center gap-1">
        <Star className="w-4 h-4 text-accent-500" />
        <span>Level {stats.level}</span>
      </div>
    </div>
  );
}