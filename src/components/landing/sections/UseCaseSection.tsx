import React from 'react';
import { Building2, Briefcase, UserCheck, Users } from 'lucide-react';

const useCases = [
  {
    role: 'Investors',
    icon: Building2,
    description: 'Find off-market deals and connect with local funding sources'
  },
  {
    role: 'Lenders',
    icon: Briefcase,
    description: 'Match with qualified borrowers seeking funding for their next project'
  },
  {
    role: 'Brokers',
    icon: UserCheck,
    description: 'Expand your network and close more deals with active investors and lenders'
  },
  {
    role: 'Wholesalers',
    icon: Users,
    description: 'Connect directly with cash buyers and close deals faster'
  }
];

export function UseCaseSection() {
  return (
    <div className="bg-white py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-primary-500 text-center mb-12 font-serif">
          Who Uses KingdomTap
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {useCases.map((useCase) => {
            const Icon = useCase.icon;
            return (
              <div key={useCase.role} className="bg-neutral-50 p-6 rounded-xl shadow-neu hover:shadow-lg transition-shadow text-center">
                <div className="inline-block p-3 bg-accent-50 rounded-full mb-4">
                  <Icon className="w-8 h-8 text-accent-500" />
                </div>
                <h3 className="text-xl font-semibold text-primary-500 mb-2">
                  {useCase.role}
                </h3>
                <p className="text-primary-600">
                  {useCase.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}