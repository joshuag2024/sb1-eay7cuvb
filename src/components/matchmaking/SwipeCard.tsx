import React from 'react';
import { Building2, MapPin, Briefcase, Award, Star } from 'lucide-react';
import { useSwipe } from '../../hooks/useSwipe';
import type { MatchProfile } from '../../types/matchmaking';

interface SwipeCardProps {
  profile: MatchProfile;
  onSwipe: (direction: 'left' | 'right') => void;
}

export function SwipeCard({ profile, onSwipe }: SwipeCardProps) {
  const { elementRef, style, handlers } = useSwipe({
    onSwipeLeft: () => onSwipe('left'),
    onSwipeRight: () => onSwipe('right'),
  });

  return (
    <div 
      ref={elementRef}
      style={style}
      {...handlers}
      className="relative w-full max-w-sm mx-auto bg-white rounded-xl shadow-neu overflow-hidden transform transition-transform touch-none hover:shadow-lg border border-neutral-100"
    >
      {/* Profile Image with Gradient Overlay */}
      <div className="relative h-56">
        <img
          src={profile.avatar || 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'}
          alt={profile.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/30" />
        
        {/* Badges */}
        <div className="absolute top-2 left-2 right-2 flex items-center justify-between">
          <div className="flex items-center gap-1">
            {profile.verified && (
              <div className="bg-accent-500 text-white px-2 py-0.5 rounded-full text-xs flex items-center gap-1 shadow-lg">
                <Award className="w-3 h-3" />
                Verified
              </div>
            )}
            <div className="bg-primary-500/90 text-white px-2 py-0.5 rounded-full text-xs flex items-center gap-1 shadow-lg">
              <Star className="w-3 h-3" />
              {profile.level}
            </div>
          </div>
          <span className="text-white text-xs px-2 py-0.5 rounded-full bg-accent-500/90 shadow-lg">
            {profile.points}
          </span>
        </div>

        {/* Name and Role */}
        <div className="absolute bottom-2 left-2 right-2 text-white">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">{profile.name}</h3>
            <span className="text-xs bg-primary-500/80 px-2 py-1 rounded-full">
              {profile.role}
            </span>
          </div>
        </div>
      </div>

      {/* Profile Details */}
      <div className="p-3 space-y-3">
        {/* Location & Experience */}
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div className="flex items-center text-primary-600">
            <MapPin className="w-4 h-4 mr-1 text-accent-500" />
            {profile.location}
          </div>
          <div className="flex items-center text-primary-600">
            <Briefcase className="w-4 h-4 mr-1 text-accent-500" />
            {profile.experience}
          </div>
        </div>

        {/* Deal Preferences */}
        <div className="flex items-center text-sm text-primary-600">
          <Building2 className="w-4 h-4 mr-1 text-accent-500 shrink-0" />
          <span className="truncate">{profile.dealPreferences.join(', ')}</span>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-3 gap-1 pt-2 border-t border-neutral-100">
          <div className="text-center">
            <div className="text-base font-semibold text-primary-500">{profile.metrics.deals}</div>
            <div className="text-xs text-primary-600">Deals</div>
          </div>
          <div className="text-center border-x border-neutral-100">
            <div className="text-base font-semibold text-primary-500">{profile.metrics.responseRate}%</div>
            <div className="text-xs text-primary-600">Response</div>
          </div>
          <div className="text-center">
            <div className="text-base font-semibold text-primary-500">{profile.metrics.matches}</div>
            <div className="text-xs text-primary-600">Matches</div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-between pt-2">
          <button
            onClick={() => onSwipe('left')}
            className="w-24 py-1.5 text-sm text-primary-600 rounded-lg hover:bg-neutral-50 transition-colors"
          >
            Skip
          </button>
          <button
            onClick={() => onSwipe('right')}
            className="w-24 py-1.5 text-sm bg-accent-500 text-white rounded-lg hover:bg-accent-600 transition-colors"
          >
            Connect
          </button>
        </div>
      </div>
    </div>
  );
}