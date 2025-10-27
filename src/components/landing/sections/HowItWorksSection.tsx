import React from 'react';
import { ArrowRight, Search, UserCheck, Building2, MessageSquare } from 'lucide-react';

export function HowItWorksSection() {
  const steps = [
    {
      icon: Search,
      title: "Find Your Match",
      description: "Browse through verified profiles of investors, lenders, brokers, and wholesalers."
    },
    {
      icon: UserCheck,
      title: "Connect Instantly",
      description: "Match with professionals who align with your investment criteria and goals."
    },
    {
      icon: Building2,
      title: "Discover Deals",
      description: "Access exclusive off-market properties and investment opportunities."
    },
    {
      icon: MessageSquare,
      title: "Close Deals",
      description: "Communicate directly and close deals efficiently through our platform."
    }
  ];

  return (
    <section id="how-it-works" className="py-20 bg-neutral-50 scroll-mt-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-primary-500 mb-4 font-serif">
            How KingdomTap Works
          </h2>
          <p className="text-lg text-primary-600 max-w-2xl mx-auto">
            Our streamlined process helps you find the right connections and close deals faster
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="relative">
                <div className="bg-white p-6 rounded-xl shadow-neu hover:shadow-lg transition-shadow">
                  <div className="bg-accent-50 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-accent-500" />
                  </div>
                  <h3 className="text-xl font-semibold text-primary-500 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-primary-600">
                    {step.description}
                  </p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2">
                    <ArrowRight className="w-6 h-6 text-accent-500" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}