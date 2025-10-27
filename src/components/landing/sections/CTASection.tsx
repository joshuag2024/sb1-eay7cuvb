import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useAuth } from '../../../contexts/AuthContext';

export function CTASection() {
  const { setShowAuth } = useAuth();

  return (
    <div className="bg-white py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-primary-500 mb-6 font-serif">
            Ready to Transform Your Real Estate Journey?
          </h2>
          <p className="text-xl text-primary-600 mb-8">
            Join thousands of real estate professionals who are already growing their network and closing more deals with KingdomTap.
          </p>
          <button
            onClick={() => setShowAuth(true)}
            className="group bg-accent-500 text-white px-8 py-4 rounded-lg text-lg font-medium 
                     hover:bg-accent-600 transition-all transform hover:scale-105 shadow-lg"
          >
            Join Our Exclusive Community
            <ArrowRight className="inline-block w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
}