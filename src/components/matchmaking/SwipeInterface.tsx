import React, { useState } from 'react';
import { ArrowLeft, Settings, X } from 'lucide-react';
import { useMatchmaking } from '../../hooks/useMatchmaking';
import { SwipeCard } from './SwipeCard';
import { MatchPreferences } from './MatchPreferences';
import { useAuth } from '../../contexts/AuthContext';

export function SwipeInterface() {
  const { currentProfile, preferences, handleSwipe, updatePreferences } = useMatchmaking();
  const { toggleMatchmaking } = useAuth();
  const [showPreferences, setShowPreferences] = useState(false);

  // Prevent body scroll when swiping
  React.useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  if (!currentProfile) {
    return (
      <div className="flex flex-col items-center justify-center h-[80vh] gap-4">
        <p className="text-primary-600">No more profiles to show right now.</p>
        <button
          onClick={toggleMatchmaking}
          className="text-accent-500 hover:text-accent-600 flex items-center gap-2 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Return to Home
        </button>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-neutral-50 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-primary shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <button
              onClick={toggleMatchmaking}
              className="flex items-center text-white hover:text-accent-500 transition-colors"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to Home
            </button>
            <button
              onClick={() => setShowPreferences(!showPreferences)}
              className="text-white hover:text-accent-500 transition-colors flex items-center gap-2"
            >
              <Settings className="w-5 h-5" />
              Preferences
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="h-[calc(100vh-4rem)] overflow-hidden">
        <div className="container mx-auto px-4 py-8 h-full">
          <div className="flex justify-center items-center h-full">
            <SwipeCard profile={currentProfile} onSwipe={handleSwipe} />
          </div>
        </div>
      </div>

      {/* Preferences Panel */}
      {showPreferences && (
        <div className="fixed inset-y-0 right-0 w-full sm:w-96 bg-white shadow-neu transform transition-transform duration-300 ease-in-out z-50">
          <div className="h-full overflow-auto">
            <div className="sticky top-0 bg-white p-4 border-b border-neutral-100 flex justify-between items-center">
              <h2 className="text-lg font-semibold text-primary-500">Match Preferences</h2>
              <button
                onClick={() => setShowPreferences(false)}
                className="p-2 hover:bg-neutral-50 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-primary-600" />
              </button>
            </div>
            <div className="p-4">
              <MatchPreferences
                preferences={preferences}
                onUpdate={updatePreferences}
              />
            </div>
          </div>
        </div>
      )}

      {/* Backdrop for mobile */}
      {showPreferences && (
        <div
          className="fixed inset-0 bg-black/50 z-40 sm:hidden"
          onClick={() => setShowPreferences(false)}
        />
      )}
    </div>
  );
}