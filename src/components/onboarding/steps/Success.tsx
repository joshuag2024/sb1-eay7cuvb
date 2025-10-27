import React, { useEffect } from 'react';
import { CheckCircle } from 'lucide-react';
import { useAuth } from '../../../contexts/AuthContext';

export function Success() {
  const { user } = useAuth();

  // Auto-redirect after a short delay
  useEffect(() => {
    const timer = setTimeout(() => {
      window.location.reload(); // Reload to trigger auth state update
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="text-center max-w-xl mx-auto">
      <div className="flex justify-center mb-6">
        <CheckCircle className="w-16 h-16 text-green-500" />
      </div>
      
      <h2 className="text-2xl font-bold text-primary-500 mb-4 font-serif">
        Welcome to KingdomTap!
      </h2>
      
      <p className="text-primary-600 mb-8">
        Your profile has been created successfully. You'll be redirected to your dashboard in a moment.
      </p>

      {user && (
        <div className="bg-white rounded-lg p-6 mb-8 text-left shadow-neu">
          <h3 className="font-semibold mb-4">Your Profile Summary</h3>
          <dl className="grid grid-cols-2 gap-4">
            <div>
              <dt className="text-sm text-primary-400">Name</dt>
              <dd className="font-medium">{user.name || 'Not provided'}</dd>
            </div>
            <div>
              <dt className="text-sm text-primary-400">Role</dt>
              <dd className="font-medium capitalize">{user.role || 'Not selected'}</dd>
            </div>
            <div>
              <dt className="text-sm text-primary-400">Location</dt>
              <dd className="font-medium">{user.location || 'Not provided'}</dd>
            </div>
            <div>
              <dt className="text-sm text-primary-400">Experience</dt>
              <dd className="font-medium">{user.experience || 'Not provided'}</dd>
            </div>
          </dl>
        </div>
      )}
    </div>
  );
}