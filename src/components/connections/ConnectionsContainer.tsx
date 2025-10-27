import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { ConnectionsList } from './ConnectionsList';
import { ConnectionsHeader } from './ConnectionsHeader';
import { ConnectionsEmptyState } from './ConnectionsEmptyState';
import { useConnections } from '../../hooks/useConnections';
import type { ConnectionFilters } from '../../types/connection';

export function ConnectionsContainer() {
  const { toggleConnections } = useAuth();
  const [filters, setFilters] = useState<ConnectionFilters>({});
  const { connections, loading, error } = useConnections(filters);

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <div className="bg-gradient-primary shadow-sm sticky top-0 z-30">
        <div className="container mx-auto px-4">
          <div className="flex items-center h-16">
            <button
              onClick={toggleConnections}
              className="flex items-center text-white hover:text-accent-500 transition-colors"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to Home
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <ConnectionsHeader 
          totalConnections={connections.length}
          filters={filters}
          onFilterChange={setFilters}
        />

        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-4 border-primary-500 border-t-transparent" />
          </div>
        ) : error ? (
          <div className="text-red-600 bg-red-50 p-4 rounded-lg">
            {error}
          </div>
        ) : connections.length === 0 ? (
          <ConnectionsEmptyState />
        ) : (
          <ConnectionsList 
            connections={connections} 
            useVirtualization={connections.length > 20}
          />
        )}
      </div>
    </div>
  );
}