import React from 'react';
import { Heart, Users, TrendingUp, Home } from 'lucide-react';

export function AboutSection() {
  const values = [
    {
      icon: Heart,
      title: 'Integrity',
      description: 'Trust is the foundation of every connection we build.'
    },
    {
      icon: Users,
      title: 'Community',
      description: 'We foster a supportive and engaging environment.'
    },
    {
      icon: TrendingUp,
      title: 'Growth',
      description: 'We empower our users to grow their networks and their investments.'
    },
    {
      icon: Home,
      title: 'Impact',
      description: 'A portion of our profits goes towards housing initiatives for the homeless.'
    }
  ];

  return (
    <div className="bg-white py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl font-bold text-primary-500 mb-6 font-serif">Our Mission</h2>
          <p className="text-lg text-primary-600">
            At KingdomTap, we believe in the power of meaningful connections to transform the real estate landscape. 
            Our faith-driven mission inspires us to create a platform that not only fosters successful deals but also 
            contributes to building homes for those in need.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value) => {
            const Icon = value.icon;
            return (
              <div key={value.title} className="text-center p-6 bg-neutral-50 rounded-xl shadow-neu hover:shadow-lg transition-shadow">
                <div className="inline-block p-3 bg-accent-50 rounded-full mb-4">
                  <Icon className="w-8 h-8 text-accent-500" />
                </div>
                <h3 className="text-xl font-semibold text-primary-500 mb-2">{value.title}</h3>
                <p className="text-primary-600">{value.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}