import React from 'react';
import { Users } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

export function ConnectionsEmptyState() {
  const { toggleMatchmaking } = useAuth();

  return (
    <div className="text-center py-12">
      <div className="bg-white rounded-xl shadow-neu p-8 max-w-md mx-auto">
        <Users className="w-16 h-16 text-primary-500 mx-auto mb-4" />
        <h2 className="text-xl font-semibold text-primary-500 mb-2">
          No Connections Yet
        </h2>
        <p className="text-primary-600 mb-6">
          Start building your network by connecting with other real estate professionals.
        </p>
        <button
          onClick={toggleMatchmaking}
          className="bg-primary-500 text-white px-6 py-3 rounded-lg hover:bg-primary-600 transition-all transform hover:scale-105"
        >
          Find Connections
        </button>
      </div>
    </div>
  );
}