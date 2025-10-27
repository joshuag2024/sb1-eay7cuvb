import React from 'react';
import { Shield, Lock, Award, CheckCircle } from 'lucide-react';

export function TrustSection() {
  const trustFactors = [
    {
      icon: Shield,
      title: 'Identity Verification',
      description: 'Every user undergoes a thorough verification process'
    },
    {
      icon: Lock,
      title: 'Secure Platform',
      description: 'Bank-level security to protect your data and transactions'
    },
    {
      icon: Award,
      title: 'Professional Standards',
      description: 'High standards for all members of our community'
    },
    {
      icon: CheckCircle,
      title: 'Verified Credentials',
      description: 'License and experience verification for professionals'
    }
  ];

  return (
    <div className="bg-neutral-50 py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-primary-500 mb-4 font-serif">
            Trust & Security
          </h2>
          <p className="text-lg text-primary-600 max-w-2xl mx-auto">
            We maintain the highest standards of verification and security to ensure a trusted environment for all our users
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {trustFactors.map((factor) => {
            const Icon = factor.icon;
            return (
              <div key={factor.title} className="bg-white p-6 rounded-xl shadow-neu hover:shadow-lg transition-shadow">
                <div className="bg-accent-50 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-accent-500" />
                </div>
                <h3 className="text-xl font-semibold text-primary-500 mb-2">
                  {factor.title}
                </h3>
                <p className="text-primary-600">
                  {factor.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}