import React, { createContext, useContext, ReactNode } from 'react';
import { AuthProvider } from './AuthContext';
import { OnboardingProvider } from './OnboardingContext';
import { NotificationProvider } from './NotificationContext';

// Create a single provider wrapper
export function AppProvider({ children }: { children: ReactNode }) {
  return (
    <AuthProvider>
      <OnboardingProvider>
        <NotificationProvider>
          {children}
        </NotificationProvider>
      </OnboardingProvider>
    </AuthProvider>
  );
}