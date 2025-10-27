import React from 'react';
import { Building2, Briefcase, UserCheck, Users, ArrowLeft } from 'lucide-react';
import { useAuth } from '../../../contexts/AuthContext';
import type { UserRole } from '../../../types/auth';

interface RoleSelectionProps {
  onSelect: (role: UserRole) => void;
  onBack?: () => void;
}

export function RoleSelection({ onSelect, onBack }: RoleSelectionProps) {
  const { setShowAuth } = useAuth();

  const roles: Array<{
    id: UserRole;
    title: string;
    description: string;
    icon: React.ReactNode;
  }> = [
    {
      id: 'investor',
      title: 'Investor',
      description: 'Looking for deals and investment opportunities',
      icon: <Building2 className="w-12 h-12" />,
    },
    {
      id: 'lender',
      title: 'Lender',
      description: 'Offering loans and financial solutions',
      icon: <Briefcase className="w-12 h-12" />,
    },
    {
      id: 'broker',
      title: 'Broker/Agent',
      description: 'Connecting buyers with opportunities',
      icon: <UserCheck className="w-12 h-12" />,
    },
    {
      id: 'wholesaler',
      title: 'Wholesaler',
      description: 'Marketing off-market properties',
      icon: <Users className="w-12 h-12" />,
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4">
      <div className="mb-8">
        <button
          onClick={() => setShowAuth(true)}
          className="flex items-center text-primary-400 hover:text-accent-500 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Sign In
        </button>
      </div>

      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-primary-500 mb-4 font-serif">Choose Your Role</h1>
        <p className="text-primary-600">Select the role that best describes your primary activity in real estate</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {roles.map((role) => (
          <button
            key={role.id}
            onClick={() => onSelect(role.id)}
            className="flex flex-col items-center p-8 bg-white rounded-xl shadow-neu hover:shadow-lg transition-all border-2 border-transparent hover:border-accent-500 group"
          >
            <div className="text-primary-400 group-hover:text-accent-500 transition-colors mb-6">
              {role.icon}
            </div>
            <h3 className="text-xl font-semibold text-primary-500 mb-3">{role.title}</h3>
            <p className="text-primary-600 text-center">{role.description}</p>
          </button>
        ))}
      </div>
    </div>
  );
}