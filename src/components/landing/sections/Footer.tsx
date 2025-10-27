import React from 'react';
import { Building2, MessageSquare, HelpCircle, Shield } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gradient-primary mt-12">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Building2 className="h-6 w-6 text-accent-500" />
              <span className="text-lg font-bold text-white">KingdomTap</span>
            </div>
            <p className="text-neutral-100 text-sm">
              Empowering real estate professionals to connect, collaborate, and grow
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-white">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#features" className="text-neutral-100 hover:text-accent-500 transition-colors">Features</a>
              </li>
              <li>
                <a href="#about" className="text-neutral-100 hover:text-accent-500 transition-colors">About Us</a>
              </li>
              <li>
                <a href="#testimonials" className="text-neutral-100 hover:text-accent-500 transition-colors">Testimonials</a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-white">Support</h3>
            <ul className="space-y-2">
              <li>
                <a href="#faq" className="text-neutral-100 hover:text-accent-500 transition-colors flex items-center">
                  <HelpCircle className="w-4 h-4 mr-2 text-accent-500" />
                  FAQs
                </a>
              </li>
              <li>
                <a href="#contact" className="text-neutral-100 hover:text-accent-500 transition-colors flex items-center">
                  <MessageSquare className="w-4 h-4 mr-2 text-accent-500" />
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-white">Legal</h3>
            <ul className="space-y-2">
              <li>
                <a href="#privacy" className="text-neutral-100 hover:text-accent-500 transition-colors flex items-center">
                  <Shield className="w-4 h-4 mr-2 text-accent-500" />
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#terms" className="text-neutral-100 hover:text-accent-500 transition-colors">Terms of Service</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}