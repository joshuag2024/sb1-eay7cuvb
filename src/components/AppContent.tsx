import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { AuthScreen } from './AuthScreen';
import { LoadingScreen } from './LoadingScreen';
import { OnboardingFlow } from './onboarding/OnboardingFlow';
import { HomePage } from './home/HomePage';
import { ProfileSettings } from './profile/ProfileSettings';
import { SwipeInterface } from './matchmaking/SwipeInterface';
import { PostDealContainer } from './deals/post/PostDealContainer';
import { ChatContainer } from './messaging/ChatContainer';
import { DealBrowser } from './deals/browse/DealBrowser';
import { ConnectionsContainer } from './connections/ConnectionsContainer';
import { NavigationLayout } from './layout/NavigationLayout';

export function AppContent() {
  const { 
    user, 
    isLoading, 
    isOnboarded, 
    showAuth, 
    showProfile,
    showMatchmaking,
    showPostDeal,
    showMessages,
    showDeals,
    showConnections,
    error 
  } = useAuth();

  if (isLoading) {
    return <LoadingScreen />;
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-primary">
        <div className="bg-white p-8 rounded-xl shadow-neu max-w-md w-full">
          <h1 className="text-xl font-bold text-red-600 mb-4">Authentication Error</h1>
          <p className="text-gray-600">{error.message}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 w-full bg-accent-500 text-white py-2 rounded-lg hover:bg-accent-600 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (!user && !showAuth) {
    return <AuthScreen />;
  }

  if (!isOnboarded) {
    return <OnboardingFlow />;
  }

  if (showConnections) {
    return <ConnectionsContainer />;
  }

  if (showDeals) {
    return <DealBrowser />;
  }

  if (showMessages) {
    return <ChatContainer />;
  }

  if (showMatchmaking) {
    return <SwipeInterface />;
  }

  if (showProfile) {
    return (
      <NavigationLayout>
        <ProfileSettings />
      </NavigationLayout>
    );
  }

  if (showPostDeal) {
    return (
      <NavigationLayout>
        <PostDealContainer />
      </NavigationLayout>
    );
  }

  return (
    <NavigationLayout>
      <HomePage />
    </NavigationLayout>
  );
}