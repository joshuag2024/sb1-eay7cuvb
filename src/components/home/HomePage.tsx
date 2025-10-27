import React, { useState } from 'react';
import { SearchBar } from '../shared/SearchBar';
import { HomeFeed } from './feed/HomeFeed';
import { RoleBasedCTA } from './cta/RoleBasedCTA';
import { useAuth } from '../../contexts/AuthContext';
import { UserProgress } from './feed/UserProgress';

export function HomePage() {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  return (
    <div className="space-y-6">
      <UserProgress />
      <div className="mb-6">
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          onFilterClick={() => setShowFilters(!showFilters)}
          debounceDelay={500}
        />
      </div>
      <HomeFeed />
      <RoleBasedCTA userRole={user?.role} />
    </div>
  );
}