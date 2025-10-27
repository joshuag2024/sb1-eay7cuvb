import React from 'react';
import { Building2, MessageSquare, HelpCircle, Shield } from 'lucide-react';

export function HomeFooter() {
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
              Connecting real estate professionals for deals, financing, and growth.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-white">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <button className="text-neutral-100 hover:text-accent-500 transition-colors">Post a Deal</button>
              </li>
              <li>
                <button className="text-neutral-100 hover:text-accent-500 transition-colors">Find Matches</button>
              </li>
              <li>
                <button className="text-neutral-100 hover:text-accent-500 transition-colors">Browse Deals</button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-white">Support</h3>
            <ul className="space-y-2">
              <li>
                <button className="text-neutral-100 hover:text-accent-500 transition-colors flex items-center">
                  <HelpCircle className="w-4 h-4 mr-2 text-accent-500" />
                  FAQs
                </button>
              </li>
              <li>
                <button className="text-neutral-100 hover:text-accent-500 transition-colors flex items-center">
                  <MessageSquare className="w-4 h-4 mr-2 text-accent-500" />
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-white">Legal</h3>
            <ul className="space-y-2">
              <li>
                <button className="text-neutral-100 hover:text-accent-500 transition-colors flex items-center">
                  <Shield className="w-4 h-4 mr-2 text-accent-500" />
                  Privacy Policy
                </button>
              </li>
              <li>
                <button className="text-neutral-100 hover:text-accent-500 transition-colors">Terms of Service</button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}