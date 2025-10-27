import React from 'react';
import { Building2, DollarSign, Users, TrendingUp, ArrowRight } from 'lucide-react';
import type { Feature } from '../types';

const features: Feature[] = [
  {
    icon: Building2,
    title: 'Find Deals',
    description: 'Connect with wholesalers and brokers for exclusive off-market opportunities'
  },
  {
    icon: DollarSign,
    title: 'Secure Funding',
    description: 'Match with lenders that fit your investment criteria and timeline'
  },
  {
    icon: Users,
    title: 'Grow Network',
    description: 'Build relationships with verified real estate professionals in your market'
  },
  {
    icon: TrendingUp,
    title: 'Scale Business',
    description: 'Access tools and connections to take your real estate business to the next level'
  }
];

export function FeatureGrid() {
  return (
    <div className="container mx-auto px-4 py-20">
      <div className="text-center mb-16">
        <h2 className="text-3xl font-bold text-primary-500 mb-4 font-serif">
          Everything You Need to Succeed
        </h2>
        <p className="text-lg text-primary-600 max-w-2xl mx-auto">
          KingdomTap provides all the tools and connections you need to grow your real estate business
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <div 
              key={feature.title}
              className="group bg-white p-8 rounded-xl shadow-neu hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="bg-accent-50 w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Icon className="w-8 h-8 text-accent-500" />
              </div>
              <h3 className="text-xl font-semibold text-primary-500 mb-3">
                {feature.title}
              </h3>
              <p className="text-primary-600 mb-4">
                {feature.description}
              </p>
              <div className="flex items-center text-accent-500 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                Learn More
                <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}