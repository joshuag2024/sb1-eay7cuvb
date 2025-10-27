import React from 'react';
import { Building2, Briefcase, UserCheck, Users } from 'lucide-react';
import type { UserRole } from '../../types/auth';

interface RoleSelectionProps {
  onSelect: (role: UserRole) => void;
}

export function RoleSelection({ onSelect }: RoleSelectionProps) {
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
      icon: <Building2 className="w-8 h-8" />,
    },
    {
      id: 'lender',
      title: 'Lender',
      description: 'Offering loans and financial solutions',
      icon: <Briefcase className="w-8 h-8" />,
    },
    {
      id: 'broker',
      title: 'Broker/Agent',
      description: 'Connecting buyers with opportunities',
      icon: <UserCheck className="w-8 h-8" />,
    },
    {
      id: 'wholesaler',
      title: 'Wholesaler',
      description: 'Marketing off-market properties',
      icon: <Users className="w-8 h-8" />,
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-center mb-8">Choose Your Role</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {roles.map((role) => (
          <button
            key={role.id}
            onClick={() => onSelect(role.id)}
            className="flex flex-col items-center p-8 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow border-2 border-transparent hover:border-blue-500"
          >
            <div className="text-blue-600 mb-4">{role.icon}</div>
            <h3 className="text-xl font-semibold mb-2">{role.title}</h3>
            <p className="text-gray-600 text-center">{role.description}</p>
          </button>
        ))}
      </div>
    </div>
  );
}