import React from 'react';
import { UserCheck } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { Card } from '../shared/Card';
import { USER_ROLES } from '../../utils/constants';
import { useUI } from '../../hooks/useUI';

export function RoleSettings() {
  const { user } = useAuth();
  const { isLoading, error } = useUI();

  const roles = [
    { id: USER_ROLES.INVESTOR, label: 'Investor', description: 'Looking for deals and investment opportunities' },
    { id: USER_ROLES.LENDER, label: 'Lender', description: 'Offering loans and financial solutions' },
    { id: USER_ROLES.BROKER, label: 'Broker/Agent', description: 'Connecting buyers with opportunities' },
    { id: USER_ROLES.WHOLESALER, label: 'Wholesaler', description: 'Marketing off-market properties' }
  ];

  return (
    <Card>
      <div className="flex items-center gap-2 mb-6">
        <UserCheck className="w-5 h-5 text-accent-500" />
        <h2 className="text-lg font-semibold text-primary-500">Role Settings</h2>
      </div>

      {error && (
        <div className="mb-4 text-sm text-red-600 bg-red-50 p-3 rounded-lg">
          {error}
        </div>
      )}

      <div className="space-y-4">
        {roles.map((role) => (
          <label
            key={role.id}
            className={`block p-4 rounded-lg border-2 cursor-pointer transition-all ${
              user?.role === role.id
                ? 'border-accent-500 bg-accent-50'
                : 'border-gray-200 hover:border-accent-200'
            }`}
          >
            <div className="flex items-center gap-3">
              <input
                type="radio"
                name="role"
                value={role.id}
                checked={user?.role === role.id}
                onChange={() => {}} // Role changes handled through onboarding
                className="text-accent-500 focus:ring-accent-500"
                disabled={true}
              />
              <div>
                <div className="font-medium text-primary-600">{role.label}</div>
                <div className="text-sm text-primary-400">{role.description}</div>
              </div>
            </div>
          </label>
        ))}
      </div>

      <div className="mt-4 text-sm text-primary-400">
        Note: Role changes require re-verification. Please contact support to change your role.
      </div>
    </Card>
  );
}