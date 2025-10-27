import React from 'react';
import { Shield, Users, TrendingUp } from 'lucide-react';
import type { Statistic } from '../types';

const statistics: Statistic[] = [
  { 
    icon: Shield,
    number: '100%', 
    label: 'Verified Users',
    description: 'All users are verified through our multi-step process'
  },
  { 
    icon: Users,
    number: '1,000+', 
    label: 'Active Members',
    description: 'Growing community of real estate professionals'
  },
  { 
    icon: TrendingUp,
    number: '$50M+', 
    label: 'Deals Closed',
    description: 'Total value of deals closed through our platform'
  }
];

export function StatisticsBar() {
  return (
    <div className="bg-gradient-primary py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {statistics.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-white/10 rounded-full mb-4">
                  <Icon className="w-8 h-8 text-accent-500" />
                </div>
                <div className="text-3xl font-bold text-white mb-2">{stat.number}</div>
                <div className="text-secondary-200 font-medium mb-2">{stat.label}</div>
                <p className="text-sm text-white/80">{stat.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}