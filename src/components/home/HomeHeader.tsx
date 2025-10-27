import React, { useState } from 'react';
import { Search, Building2, Filter } from 'lucide-react';
import { NotificationBell } from '../notifications/NotificationBell';
import { useAuth } from '../../contexts/AuthContext';
import { useNotificationContext } from '../notifications/NotificationProvider';

export function HomeHeader() {
  const { user, toggleProfile } = useAuth();
  const { unreadCount } = useNotificationContext();
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  return (
    <header className="sticky top-0 bg-white shadow-sm z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Building2 className="h-8 w-8 text-blue-600" />
            <span className="text-xl font-bold">KingdomTap</span>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl mx-8">
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search deals, users, or topics..."
                className="w-full pl-10 pr-10 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-blue-600"
              >
                <Filter className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center space-x-4">
            <NotificationBell count={unreadCount} onClick={() => {}} />
            <button
              onClick={toggleProfile}
              className="flex items-center space-x-2 hover:bg-gray-100 rounded-lg p-2"
            >
              {user?.avatar ? (
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-8 h-8 rounded-full object-cover"
                />
              ) : (
                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-semibold">
                  {user?.name?.[0]}
                </div>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}