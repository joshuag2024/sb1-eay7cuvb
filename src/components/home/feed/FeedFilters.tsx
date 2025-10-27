import React from 'react';
import { Building2, Users, MessageSquare, TrendingUp } from 'lucide-react';
import { useAuth } from '../../../contexts/AuthContext';

interface FeedFiltersProps {
  activeFilter: string;
  onFilterChange: (filter: string) => void;
}

export function FeedFilters({ activeFilter, onFilterChange }: FeedFiltersProps) {
  const { toggleConnections } = useAuth();

  const filters = [
    { id: 'all', label: 'All', icon: TrendingUp },
    { id: 'deals', label: 'Deals', icon: Building2 },
    { id: 'network', label: 'Network', icon: Users, onClick: toggleConnections },
    { id: 'messages', label: 'Messages', icon: MessageSquare },
  ];

  return (
    <div className="flex space-x-2 overflow-x-auto pb-2">
      {filters.map((filter) => {
        const Icon = filter.icon;
        return (
          <button
            key={filter.id}
            onClick={() => {
              if (filter.onClick) {
                filter.onClick();
              } else {
                onFilterChange(filter.id);
              }
            }}
            className={`flex items-center px-4 py-2 rounded-lg transition-all transform hover:scale-105 ${
              activeFilter === filter.id
                ? 'bg-primary-500 text-white shadow-sm'
                : 'bg-white text-primary-600 hover:bg-primary-50 hover:text-primary-500'
            }`}
          >
            <Icon className="w-4 h-4 mr-2" />
            {filter.label}
          </button>
        );
      })}
    </div>
  );
}