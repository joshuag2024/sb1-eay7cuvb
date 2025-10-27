import React from 'react';
import { AuthProvider } from './contexts/AuthContext';
import { OnboardingProvider } from './contexts/OnboardingContext';
import { NotificationProvider } from './contexts/NotificationContext';
import { AppContent } from './components/AppContent';
import { WelcomePage } from './components/landing/WelcomePage';
import { MortgageCalculatorPage } from './pages/MortgageCalculatorPage';
import { InterestRatesPage } from './pages/InterestRatesPage';
import { PublicRecordsPage } from './pages/PublicRecordsPage';
import { useAuth } from './contexts/AuthContext';

function App() {
  const { user, showAuth } = useAuth();
  const path = window.location.pathname;

  // Route definitions for calculator and interest rates
  if (path === '/mortgage-calculator') {
    return <MortgageCalculatorPage />;
  }
  
  if (path === '/interest-rates') {
    return <InterestRatesPage />;
  }
  
  if (path === '/public-records') {
    return <PublicRecordsPage />;
  }

  // Other routes
  if (!user && !showAuth) {
    return <WelcomePage />;
  }

  return (
    <AuthProvider>
      <OnboardingProvider>
        <NotificationProvider>
          <AppContent />
        </NotificationProvider>
      </OnboardingProvider>
    </AuthProvider>
  );
}

export default App;