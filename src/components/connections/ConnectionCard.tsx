import React from 'react';
import { MessageSquare, UserCircle, MapPin, Shield, Clock } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import type { Connection } from '../../types/connection';
import { useAuth } from '../../contexts/AuthContext';

interface ConnectionCardProps {
  connection: Connection;
}

export function ConnectionCard({ connection }: ConnectionCardProps) {
  const { toggleMessages } = useAuth();

  return (
    <div className="bg-white rounded-xl shadow-neu p-6 border border-neutral-100/50 hover:border-accent-100 transition-colors">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          {connection.user.avatar ? (
            <img
              src={connection.user.avatar}
              alt={connection.user.name}
              className="w-12 h-12 rounded-full object-cover ring-2 ring-accent-100"
            />
          ) : (
            <div className="w-12 h-12 rounded-full bg-primary-50 text-primary-500 flex items-center justify-center ring-2 ring-accent-100">
              <UserCircle className="w-6 h-6" />
            </div>
          )}
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-medium text-primary-600">{connection.user.name}</h3>
              {connection.user.verified && (
                <Shield className="w-4 h-4 text-accent-500" />
              )}
            </div>
            <p className="text-sm text-primary-400 capitalize">{connection.user.role}</p>
          </div>
        </div>
        {connection.isNew && (
          <span className="px-2 py-1 bg-accent-50 text-accent-600 text-xs rounded-full">
            New
          </span>
        )}
      </div>

      {/* Location */}
      <div className="flex items-center gap-2 text-sm text-primary-500 mb-4">
        <MapPin className="w-4 h-4 text-accent-500" />
        {connection.user.location}
      </div>

      {/* Connected Time */}
      <div className="flex items-center gap-2 text-sm text-primary-400 mb-4">
        <Clock className="w-4 h-4" />
        Connected {formatDistanceToNow(connection.createdAt)} ago
      </div>

      {/* Actions */}
      <div className="flex gap-2">
        <button
          onClick={toggleMessages}
          className="flex-1 flex items-center justify-center gap-2 bg-primary-500 text-white px-4 py-2 rounded-lg hover:bg-primary-600 transition-colors"
        >
          <MessageSquare className="w-4 h-4" />
          Message
        </button>
        <button
          className="flex-1 bg-neutral-50 text-primary-600 px-4 py-2 rounded-lg hover:bg-neutral-100 transition-colors"
        >
          View Profile
        </button>
      </div>
    </div>
  );
}