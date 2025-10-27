import React, { useState } from 'react';
import { ArrowLeft, Bell, Settings } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { PublicRecordsList } from './PublicRecordsList';
import { PublicRecordsFilters } from './PublicRecordsFilters';
import { UserAlertsPanel } from './UserAlertsPanel';
import { RecordAlertsPanel } from './RecordAlertsPanel';
import { usePublicRecords, useRecordAlerts } from '../../hooks/usePublicRecords';
import type { PublicRecordSearchParams } from '../../types/publicRecords';

export function PublicRecordsContainer() {
  const { user, toggleDeals } = useAuth();
  const [searchParams, setSearchParams] = useState<PublicRecordSearchParams>({
    sortBy: 'recording_date',
    sortOrder: 'desc',
    limit: 20
  });
  const [showFilters, setShowFilters] = useState(false);
  const [showAlerts, setShowAlerts] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const { 
    records, 
    loading, 
    error, 
    total, 
    hasMore, 
    searchRecords, 
    loadMore 
  } = usePublicRecords(searchParams);

  const { 
    alerts: recordAlerts, 
    unreadCount 
  } = useRecordAlerts(user?.id || '');

  const handleSearch = (newParams: PublicRecordSearchParams) => {
    const updatedParams = { ...searchParams, ...newParams, page: 1 };
    setSearchParams(updatedParams);
    searchRecords(updatedParams);
  };

  const handleFilterChange = (filters: any) => {
    handleSearch({ ...searchParams, filters });
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <div className="bg-gradient-primary shadow-sm sticky top-0 z-30">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <h1 className="text-xl font-bold text-white font-serif">Public Records</h1>

            <div className="flex items-center gap-4">
              {/* Notifications */}
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative text-white hover:text-accent-500 transition-colors"
              >
                <Bell className="w-6 h-6" />
                {unreadCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-accent-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {unreadCount > 99 ? '99+' : unreadCount}
                  </span>
                )}
              </button>

              {/* Alerts Management */}
              <button
                onClick={() => setShowAlerts(!showAlerts)}
                className="text-white hover:text-accent-500 transition-colors"
              >
                <Settings className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Filters */}
          <aside className="lg:col-span-1">
            <div className="sticky top-24">
              <PublicRecordsFilters
                onFilterChange={handleFilterChange}
                showMobile={showFilters}
                onCloseMobile={() => setShowFilters(false)}
              />
            </div>
          </aside>

          {/* Records List */}
          <main className="lg:col-span-3">
            {error ? (
              <div className="bg-red-50 text-red-600 p-4 rounded-lg">
                {error}
              </div>
            ) : (
              <PublicRecordsList
                records={records}
                loading={loading}
                hasMore={hasMore}
                onLoadMore={loadMore}
                onToggleFilters={() => setShowFilters(!showFilters)}
                useVirtualization={records.length > 50}
              />
            )}
          </main>
        </div>
      </div>

      {/* Alerts Management Panel */}
      {showAlerts && (
        <UserAlertsPanel
          isOpen={showAlerts}
          onClose={() => setShowAlerts(false)}
          userId={user?.id || ''}
        />
      )}

      {/* Notifications Panel */}
      {showNotifications && (
        <RecordAlertsPanel
          isOpen={showNotifications}
          onClose={() => setShowNotifications(false)}
          userId={user?.id || ''}
        />
      )}
    </div>
  );
}