import React from 'react';
import { Quote } from 'lucide-react';

export function TestimonialsSection() {
  const testimonials = [
    {
      quote: "KingdomTap has revolutionized the way I find and close deals. The platform is intuitive, and the connections I've made are invaluable.",
      author: "John D.",
      role: "Investor"
    },
    {
      quote: "The matchmaking feature saves me time and connects me with the right clients. It's a game-changer.",
      author: "Sarah T.",
      role: "Lender"
    },
    {
      quote: "From finding deals to closing them, KingdomTap simplifies everything. The community feed is an added bonus!",
      author: "Michael B.",
      role: "Broker"
    }
  ];

  return (
    <div className="bg-gradient-primary py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-white text-center mb-12 font-serif">
          What Our Users Say
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-lg">
              <Quote className="w-8 h-8 text-accent-500 mb-4" />
              <p className="text-primary-600 mb-6">"{testimonial.quote}"</p>
              <div className="flex items-center">
                <div className="ml-3">
                  <p className="font-semibold text-primary-500">{testimonial.author}</p>
                  <p className="text-sm text-primary-400">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}