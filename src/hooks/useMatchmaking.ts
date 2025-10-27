import { useState, useCallback, useEffect } from 'react';
import { UnifiedService } from '../services/unified/unifiedService';
import type { MatchProfile, MatchPreferencesData } from '../types/matchmaking';

export function useMatchmaking() {
  const [currentProfile, setCurrentProfile] = useState<MatchProfile | null>(null);
  const [profiles, setProfiles] = useState<MatchProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [preferences, setPreferences] = useState<MatchPreferencesData>({
    dealSize: { min: 100000, max: 1000000 },
    propertyTypes: ['single-family', 'multi-family'],
    locationRadius: 50,
    minResponseRate: 70
  });

  // Load initial profile
  useEffect(() => {
    const loadCurrentProfile = async () => {
      try {
        setLoading(true);
        const profile = await UnifiedService.getCurrentProfile();
        setCurrentProfile(profile);
        
        // Also load potential matches
        const matchProfiles = await UnifiedService.getMatchProfiles(preferences);
        setProfiles(matchProfiles);
      } catch (error) {
        console.error('Failed to load profile:', error);
      } finally {
        setLoading(false);
      }
    };
    
    loadCurrentProfile();
  }, []);

  const handleSwipe = useCallback((direction: 'left' | 'right') => {
    if (!currentProfile) return;
    
    // Record swipe
    UnifiedService.recordSwipe(currentProfile.id, direction);
    
    // Move to next profile
    if (profiles.length > 0) {
      const nextProfile = profiles[0];
      setCurrentProfile(nextProfile);
      setProfiles(prev => prev.slice(1));
    } else {
      setCurrentProfile(null);
    }
  }, [currentProfile, profiles]);

  const updatePreferences = useCallback(async (newPreferences: Partial<MatchPreferencesData>) => {
    const updatedPreferences = { ...preferences, ...newPreferences };
    
    setPreferences(updatedPreferences);
    
    // Reload profiles with new preferences
    try {
      setLoading(true);
      const matchProfiles = await UnifiedService.getMatchProfiles(updatedPreferences);
      setProfiles(matchProfiles);
      if (matchProfiles.length > 0 && !currentProfile) {
        setCurrentProfile(matchProfiles[0]);
        setProfiles(matchProfiles.slice(1));
      }
    } catch (error) {
      console.error('Failed to load profiles with new preferences:', error);
    } finally {
      setLoading(false);
    }
  }, [preferences, currentProfile]);

  return {
    currentProfile,
    preferences,
    loading,
    handleSwipe,
    updatePreferences
  };
}