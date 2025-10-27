import React from 'react';
import { Users } from 'lucide-react';
import { useMatchmaking } from '../../../hooks/useMatchmaking';
import { useAuth } from '../../../contexts/AuthContext';
import { MatchmakingStats } from './MatchmakingStats';

export function MatchmakingBanner() {
  const { currentProfile } = useMatchmaking();
  const { toggleMatchmaking } = useAuth();

  return (
    <div className="bg-white rounded-xl shadow-neu overflow-hidden border border-neutral-100/50 hover:border-accent-100 transition-colors">
      <div className="p-6">
        <h2 className="text-xl font-semibold mb-4 flex items-center text-primary-500">
          <Users className="w-6 h-6 text-accent-500 mr-2" />
          Find Your Next Connection
        </h2>
        
        {currentProfile ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <img
                  src={currentProfile.avatar}
                  alt={currentProfile.name}
                  className="w-12 h-12 rounded-full object-cover ring-2 ring-accent-100"
                />
                <div>
                  <h3 className="font-medium text-primary-600">{currentProfile.name}</h3>
                  <p className="text-sm text-primary-400 capitalize">{currentProfile.role}</p>
                </div>
              </div>
              <button 
                onClick={toggleMatchmaking}
                className="bg-accent-500 text-white px-6 py-2 rounded-lg hover:bg-accent-600 transition-all transform hover:scale-105 shadow-sm"
              >
                Start Matching
              </button>
            </div>

            <MatchmakingStats stats={{
              matches: currentProfile.metrics.matches,
              responseRate: currentProfile.metrics.responseRate,
              level: currentProfile.level
            }} />
          </div>
        ) : (
          <div className="flex items-center justify-between">
            <p className="text-primary-600 max-w-lg">
              Connect with real estate professionals that match your criteria and expand your network.
            </p>
            <button 
              onClick={toggleMatchmaking}
              className="bg-accent-500 text-white px-6 py-2 rounded-lg hover:bg-accent-600 transition-all transform hover:scale-105 shadow-sm whitespace-nowrap"
            >
              Start Matching
            </button>
          </div>
        )}
      </div>
    </div>
  );
}