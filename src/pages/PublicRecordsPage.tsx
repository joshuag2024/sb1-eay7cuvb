import React from 'react';
import { ArrowLeft, Building2 } from 'lucide-react';
import { PublicRecordsContainer } from '../components/publicRecords/PublicRecordsContainer';
import { useAuth } from '../contexts/AuthContext';

export function PublicRecordsPage() {
  const { user } = useAuth();

  const handleBackToHome = () => {
    // Navigate back to the app homepage
    window.location.href = '/';
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <div className="bg-gradient-primary shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex items-center h-16">
            <button
              onClick={handleBackToHome}
              className="flex items-center text-white hover:text-accent-500 transition-colors"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              {user ? 'Back to App' : 'Back to Home'}
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <PublicRecordsContainer />
    </div>
  );
}