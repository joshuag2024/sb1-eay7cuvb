import React from 'react';
import { Building2, DollarSign, UserCheck, Users } from 'lucide-react';
import { useAuth } from '../../../contexts/AuthContext';
import type { UserRole } from '../../../types/auth';

interface RoleBasedCTAProps {
  userRole?: UserRole;
}

export function RoleBasedCTA({ userRole }: RoleBasedCTAProps) {
  const { toggleDeals, togglePostDeal } = useAuth();

  const ctaConfig = {
    investor: {
      title: 'Ready to Find Your Next Deal?',
      description: 'Browse exclusive off-market properties and connect with sellers.',
      cta: 'Browse Deals',
      icon: Building2,
      onClick: toggleDeals
    },
    lender: {
      title: 'Connect with Borrowers',
      description: 'Find qualified borrowers seeking funding for their next project.',
      cta: 'View Loan Requests',
      icon: DollarSign,
      onClick: toggleDeals
    },
    broker: {
      title: 'Expand Your Network',
      description: 'Connect with investors and sellers to grow your business.',
      cta: 'Start Networking',
      icon: UserCheck,
      onClick: toggleDeals
    },
    wholesaler: {
      title: 'Market Your Deals',
      description: 'Reach thousands of qualified investors with your off-market properties.',
      cta: 'Post a Deal',
      icon: Users,
      onClick: togglePostDeal
    }
  };

  if (!userRole || !ctaConfig[userRole]) return null;

  const config = ctaConfig[userRole];
  const Icon = config.icon;

  return (
    <div className="bg-white rounded-xl shadow-neu p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between">
        <div className="space-y-3">
          <h2 className="text-xl font-semibold text-primary-500 font-serif">{config.title}</h2>
          <p className="text-primary-600">{config.description}</p>
          <button 
            onClick={config.onClick}
            className="bg-accent-500 text-white px-6 py-3 rounded-lg hover:bg-accent-600 transition-all transform hover:scale-105"
          >
            {config.cta}
          </button>
        </div>
        <Icon className="w-12 h-12 text-accent-500" />
      </div>
    </div>
  );
}