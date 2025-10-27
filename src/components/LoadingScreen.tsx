import React from 'react';
import { Building2 } from 'lucide-react';

export function LoadingScreen() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-primary">
      <div className="text-center">
        <Building2 className="w-16 h-16 mx-auto mb-6 text-accent-500 animate-bounce" />
        <div className="w-16 h-16 border-4 border-t-accent-500 border-accent-200 rounded-full animate-spin mx-auto" />
        <div className="mt-4 text-white font-medium">Loading KingdomTap...</div>
      </div>
    </div>
  );
}