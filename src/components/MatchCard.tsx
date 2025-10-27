import React from 'react';
import { Building2, MapPin, Briefcase } from 'lucide-react';
import type { User } from '../types';

interface MatchCardProps {
  user: User;
  onSwipe: (direction: 'left' | 'right') => void;
}

export function MatchCard({ user, onSwipe }: MatchCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden max-w-md w-full">
      <div className="relative h-64">
        <img
          src={user.avatar || 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80'}
          alt={user.name}
          className="w-full h-full object-cover"
        />
        {user.verified && (
          <div className="absolute top-4 right-4 bg-blue-600 text-white px-2 py-1 rounded-full text-sm">
            Verified
          </div>
        )}
      </div>

      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold text-gray-900">{user.name}</h3>
          <span className="text-blue-600 font-medium">{user.role}</span>
        </div>

        <div className="space-y-3">
          <div className="flex items-center text-gray-600">
            <MapPin className="h-5 w-5 mr-2" />
            <span>{user.location}</span>
          </div>
          <div className="flex items-center text-gray-600">
            <Briefcase className="h-5 w-5 mr-2" />
            <span>{user.experience}</span>
          </div>
          <div className="flex items-center text-gray-600">
            <Building2 className="h-5 w-5 mr-2" />
            <span>{user.goals.join(', ')}</span>
          </div>
        </div>

        <div className="mt-6 flex justify-between gap-4">
          <button
            onClick={() => onSwipe('left')}
            className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-lg hover:bg-gray-200 transition-colors"
          >
            Pass
          </button>
          <button
            onClick={() => onSwipe('right')}
            className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Connect
          </button>
        </div>
      </div>
    </div>
  );
}