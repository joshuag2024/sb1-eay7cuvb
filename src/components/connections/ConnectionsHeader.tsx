import React from 'react';
import { Search, Filter } from 'lucide-react';
import type { ConnectionFilters } from '../../types/connection';

interface ConnectionsHeaderProps {
  totalConnections: number;
  filters: ConnectionFilters;
  onFilterChange: (filters: ConnectionFilters) => void;
}

export function ConnectionsHeader({ totalConnections, filters, onFilterChange }: ConnectionsHeaderProps) {
  return (
    <div className="mb-8 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-primary-500 font-serif">
          My Connections ({totalConnections})
        </h1>
      </div>

      <div className="flex gap-4">
        {/* Search */}
        <div className="flex-1 relative">
          <input
            type="text"
            placeholder="Search connections..."
            value={filters.query || ''}
            onChange={(e) => onFilterChange({ ...filters, query: e.target.value })}
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-neutral-200 focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-primary-400" />
        </div>

        {/* Filters */}
        <select
          value={filters.role || ''}
          onChange={(e) => onFilterChange({ ...filters, role: e.target.value as any })}
          className="px-4 py-2 rounded-lg border border-neutral-200 focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
        >
          <option value="">All Roles</option>
          <option value="investor">Investors</option>
          <option value="lender">Lenders</option>
          <option value="broker">Brokers</option>
          <option value="wholesaler">Wholesalers</option>
        </select>

        <select
          value={filters.sortBy || 'recent'}
          onChange={(e) => onFilterChange({ ...filters, sortBy: e.target.value as any })}
          className="px-4 py-2 rounded-lg border border-neutral-200 focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
        >
          <option value="recent">Most Recent</option>
          <option value="name">Name</option>
          <option value="activity">Most Active</option>
        </select>
      </div>
    </div>
  );
}