import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { MortgageCalculator } from '../components/calculators/MortgageCalculator';

export function MortgageCalculatorPage() {
  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <div className="bg-gradient-primary shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex items-center h-16">
            <a
              href="/"
              className="flex items-center text-white hover:text-accent-500 transition-colors"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to Home
            </a>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        <MortgageCalculator />
      </div>
    </div>
  );
}