import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { SwipeCard } from './matchmaking/SwipeCard';
import { MatchPreferences } from './matchmaking/MatchPreferences';
import { useMatchmaking } from '../hooks/useMatchmaking';

export function Dashboard() {
  const { user } = useAuth();
  const { currentProfile, preferences, handleSwipe, updatePreferences } = useMatchmaking();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <h1 className="text-2xl font-bold mb-8">Welcome, {user?.name}</h1>
          {currentProfile && (
            <div className="flex justify-center">
              <SwipeCard
                profile={currentProfile}
                onSwipe={handleSwipe}
              />
            </div>
          )}
        </div>
        <div>
          <MatchPreferences
            preferences={preferences}
            onUpdate={updatePreferences}
          />
        </div>
      </div>
    </div>
  );
}