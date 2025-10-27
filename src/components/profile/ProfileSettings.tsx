import React from 'react';
import { Settings, ArrowLeft, LogOut } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { ProfilePhoto } from './ProfilePhoto';
import { SecuritySettings } from './SecuritySettings';
import { ContactSettings } from './ContactSettings';
import { LocationSettings } from './LocationSettings';
import { RoleSettings } from './RoleSettings';
import { Button } from '../shared/Button';
import { Card } from '../shared/Card';

export function ProfileSettings() {
  const { user, toggleProfile, signOut } = useAuth();

  const handleSignOut = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error('Failed to sign out:', error);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <Settings className="w-6 h-6 text-accent-500" />
          <h1 className="text-2xl font-bold text-primary-500 font-serif">Profile Settings</h1>
        </div>
        <button
          onClick={toggleProfile}
          className="flex items-center gap-2 text-primary-400 hover:text-accent-500 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Home
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Photo and Quick Actions */}
        <div className="lg:col-span-1 space-y-6">
          <Card>
            <ProfilePhoto 
              currentPhotoUrl={user?.avatar}
              name={user?.name || ''}
            />
            <div className="mt-4 pt-4 border-t border-neutral-100">
              <div className="text-sm text-primary-600">
                <p className="font-medium">{user?.name}</p>
                <p>{user?.email}</p>
                <p className="capitalize">{user?.role}</p>
              </div>
              <Button
                variant="accent"
                size="sm"
                icon={LogOut}
                onClick={handleSignOut}
                className="w-full mt-4"
              >
                Sign Out
              </Button>
            </div>
          </Card>
        </div>

        {/* Settings Sections */}
        <div className="lg:col-span-2 space-y-6">
          <ContactSettings />
          <RoleSettings />
          <SecuritySettings />
          <LocationSettings />
        </div>
      </div>
    </div>
  );
}