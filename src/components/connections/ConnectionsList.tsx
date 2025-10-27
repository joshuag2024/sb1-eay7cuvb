import React from 'react';
import { ConnectionCard } from './ConnectionCard';
import { VirtualizedList } from '../shared/VirtualizedList';
import type { Connection } from '../../types/connection';

interface ConnectionsListProps {
  connections: Connection[];
  useVirtualization?: boolean;
}

export function ConnectionsList({ connections, useVirtualization = false }: ConnectionsListProps) {
  const ITEM_HEIGHT = 200; // Approximate height of ConnectionCard
  const CONTAINER_HEIGHT = 600; // Height of the container

  if (useVirtualization && connections.length > 20) {
    return (
      <VirtualizedList
        items={connections}
        itemHeight={ITEM_HEIGHT}
        containerHeight={CONTAINER_HEIGHT}
        renderItem={(connection) => (
          <div className="p-3">
            <ConnectionCard connection={connection} />
          </div>
        )}
        className="border rounded-lg"
      />
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {connections.map(connection => (
        <ConnectionCard 
          key={connection.id} 
          connection={connection} 
        />
      ))}
    </div>
  );
}