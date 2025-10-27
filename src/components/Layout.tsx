import React from 'react';
import { Navigation } from './Navigation';
import { useAuth } from '../contexts/AuthContext';

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50">
      {user && <Navigation />}
      <main className="container mx-auto px-4 py-8">
        {children}
      </main>
    </div>
  );
}