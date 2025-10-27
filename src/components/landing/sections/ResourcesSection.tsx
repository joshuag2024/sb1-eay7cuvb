import React from 'react';
import { Calculator, FileText, BookOpen, TrendingUp } from 'lucide-react';

export function ResourcesSection() {
  const handleResourceClick = (path: string) => {
    window.location.href = path;
  };

  return (
    <section id="resources" className="py-20 bg-neutral-50 scroll-mt-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold text-primary-500 mb-4 font-serif">
            Resources
          </h2>
          <p className="text-lg text-primary-600 max-w-2xl mx-auto">
            Tools and resources to help you make informed real estate decisions
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <button 
            onClick={() => handleResourceClick('/mortgage-calculator')}
            className="bg-white p-6 rounded-xl shadow-neu hover:shadow-lg transition-all transform hover:-translate-y-1"
          >
            <Calculator className="w-12 h-12 text-accent-500 mb-4" />
            <h3 className="text-xl font-semibold text-primary-500 mb-2">
              Mortgage Calculator
            </h3>
            <p className="text-primary-600">
              Calculate your estimated monthly mortgage payments and total costs
            </p>
          </button>

          <button 
            onClick={() => handleResourceClick('/interest-rates')}
            className="bg-white p-6 rounded-xl shadow-neu hover:shadow-lg transition-all transform hover:-translate-y-1"
          >
            <TrendingUp className="w-12 h-12 text-accent-500 mb-4" />
            <h3 className="text-xl font-semibold text-primary-500 mb-2">
              Interest Rates
            </h3>
            <p className="text-primary-600">
              Current commercial loan rates and financing options
            </p>
          </button>

          <div className="bg-white p-6 rounded-xl shadow-neu opacity-50">
            <BookOpen className="w-12 h-12 text-accent-500 mb-4" />
            <h3 className="text-xl font-semibold text-primary-500 mb-2">
              Investment Guides
            </h3>
            <p className="text-primary-600">
              Coming soon: Comprehensive guides and tutorials
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-neu opacity-50">
            <FileText className="w-12 h-12 text-accent-500 mb-4" />
            <h3 className="text-xl font-semibold text-primary-500 mb-2">
              Document Templates
            </h3>
            <p className="text-primary-600">
              Coming soon: Essential real estate document templates
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}