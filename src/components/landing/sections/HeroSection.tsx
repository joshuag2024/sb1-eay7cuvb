import React from 'react';
import { Building2, ArrowRight } from 'lucide-react';
import { useAuth } from '../../../contexts/AuthContext';

export function HeroSection() {
  const { setShowAuth } = useAuth();

  return (
    <div className="container mx-auto px-4 py-24 text-center relative">
      <div className="mb-8 text-accent-500 animate-float">
        <Building2 className="w-20 h-20 mx-auto" />
      </div>

      <h1 className="text-4xl md:text-6xl font-bold text-primary-500 mb-4 font-serif">
        Empowering Real Estate Connections{' '}
        <span className="text-accent-500">with Purpose</span>
      </h1>

      <p className="text-xl md:text-2xl text-primary-600 mb-8 font-serif">
        Build the Kingdom with Us! Your next impactful connection is just a tap away.
      </p>

      <div className="max-w-2xl mx-auto mb-12 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-lg shadow-neu">
          <h3 className="font-semibold text-primary-500">Find Deals</h3>
          <p className="text-sm text-primary-600">Access exclusive off-market properties</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-neu">
          <h3 className="font-semibold text-primary-500">Make Connections</h3>
          <p className="text-sm text-primary-600">Network with verified professionals</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-neu">
          <h3 className="font-semibold text-primary-500">Close Faster</h3>
          <p className="text-sm text-primary-600">Streamline your deal flow</p>
        </div>
      </div>

      <div className="flex flex-col items-center gap-4">
        <button
          onClick={() => setShowAuth(true)}
          className="group bg-accent-500 text-white px-8 py-4 rounded-lg text-lg font-medium 
                   hover:bg-accent-600 transition-all transform hover:scale-105 shadow-lg 
                   hover:shadow-xl flex items-center gap-2 animate-pulse hover:animate-none"
        >
          Start Growing Your Network
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>
        <p className="text-sm text-primary-400">
          Join 1,000+ real estate professionals already growing their business
        </p>
      </div>

      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ArrowRight className="w-6 h-6 text-accent-500 transform rotate-90" />
      </div>
    </div>
  );
}