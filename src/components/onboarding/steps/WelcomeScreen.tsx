import React from 'react';
import { Building2, ArrowRight, Users, DollarSign, TrendingUp } from 'lucide-react';
import { useAuth } from '../../../contexts/AuthContext';

interface WelcomeScreenProps {
  onStart?: () => void;
}

export function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  const { setShowAuth } = useAuth();

  const handleGetStarted = () => {
    setShowAuth(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-neutral-100 to-secondary-400 flex flex-col items-center justify-center px-4 py-12">
      {/* Logo and Branding */}
      <div className="mb-8 text-accent-500 animate-float">
        <Building2 className="w-20 h-20 mx-auto" />
      </div>

      {/* Main Title */}
      <h1 className="text-4xl md:text-5xl font-bold text-primary-500 mb-4 text-center font-serif">
        Welcome to KingdomTap
      </h1>

      {/* Tagline */}
      <p className="text-xl text-primary-600 mb-12 max-w-lg text-center">
        Connecting Real Estate Professionals for Deals, Financing, and Growth
      </p>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 max-w-4xl w-full px-4">
        {[
          {
            icon: <Building2 className="w-8 h-8 text-accent-500" />,
            title: 'Find Deals',
            description: 'Connect with wholesalers and brokers for exclusive opportunities'
          },
          {
            icon: <DollarSign className="w-8 h-8 text-accent-500" />,
            title: 'Secure Funding',
            description: 'Match with lenders that fit your investment criteria'
          },
          {
            icon: <Users className="w-8 h-8 text-accent-500" />,
            title: 'Grow Network',
            description: 'Build relationships with verified real estate professionals'
          }
        ].map((feature) => (
          <div 
            key={feature.title}
            className="bg-white p-6 rounded-xl shadow-neu hover:shadow-lg transition-shadow"
          >
            <div className="mb-4">{feature.icon}</div>
            <h3 className="font-semibold text-primary-500 mb-2">
              {feature.title}
            </h3>
            <p className="text-primary-600 text-sm">
              {feature.description}
            </p>
          </div>
        ))}
      </div>

      {/* Stats Section */}
      <div className="flex flex-wrap justify-center gap-8 mb-12 text-center">
        {[
          { number: '1,000+', label: 'Active Investors' },
          { number: '$50M+', label: 'Deals Closed' },
          { number: '95%', label: 'Success Rate' }
        ].map((stat) => (
          <div key={stat.label}>
            <div className="text-2xl font-bold text-accent-500">{stat.number}</div>
            <div className="text-primary-600">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Get Started Button */}
      <button
        onClick={handleGetStarted}
        className="group bg-accent-500 text-white px-8 py-3 rounded-lg text-lg font-medium hover:bg-accent-600 transition-all transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center gap-2"
      >
        Get Started
        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
      </button>
    </div>
  );
}