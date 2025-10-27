import React, { createContext, useContext, useState, useEffect } from 'react';
import type { User } from '../types';
import { AuthService } from '../services/auth/authService';
import { UnifiedService } from '../services/unified/unifiedService';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isOnboarded: boolean;
  showAuth: boolean;
  showProfile: boolean;
  showMatchmaking: boolean;
  showPostDeal: boolean;
  showMessages: boolean;
  showDeals: boolean;
  showConnections: boolean;
  error: Error | null;
  setShowAuth: (show: boolean) => void;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, name: string) => Promise<void>;
  signOut: () => Promise<void>;
  toggleProfile: () => void;
  toggleMatchmaking: () => void;
  togglePostDeal: () => void;
  toggleMessages: () => void;
  toggleDeals: () => void;
  toggleConnections: () => void;
  updateProfile: (updates: Partial<User>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isOnboarded, setIsOnboarded] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showMatchmaking, setShowMatchmaking] = useState(false);
  const [showPostDeal, setShowPostDeal] = useState(false);
  const [showMessages, setShowMessages] = useState(false);
  const [showDeals, setShowDeals] = useState(false);
  const [showConnections, setShowConnections] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    // Initialize auth state
    const initAuth = async () => {
      try {
        const mockUser = await UnifiedService.getProfile('current-user');
        
        if (mockUser) {
          setUser(mockUser);
          setIsOnboarded(true);
        }
      } catch (err) {
        console.error('Auth initialization error:', err);
        setError(err instanceof Error ? err : new Error('Authentication failed'));
      } finally {
        setIsLoading(false);
      }
    };

    initAuth();
  }, []);

  const signIn = async (email: string, password: string) => {
    setError(null);
    try {
      const { data, error: signInError } = await AuthService.signIn(email, password);
      if (signInError) throw signInError;

      if (data.user) {
        const profile = await AuthService.getProfile(data.user.id);
        if (profile) {
          setUser(profile);
          setIsOnboarded(true);
          setShowAuth(false);
        }
      }
    } catch (err) {
      console.error('Sign in error:', err);
      throw err;
    }
  };

  const signUp = async (email: string, password: string, name: string) => {
    setError(null);
    try {
      const { data, error: signUpError } = await AuthService.signUp(email, password, name);
      if (signUpError) throw signUpError;

      if (data.user) {
        const profile = await AuthService.getProfile(data.user.id);
        if (profile) {
          setUser(profile);
          setIsOnboarded(false);
          setShowAuth(false);
        }
      }
    } catch (err) {
      console.error('Sign up error:', err);
      throw err;
    }
  };

  const signOut = async () => {
    setError(null);
    try {
      await AuthService.signOut();
      setUser(null);
      setIsOnboarded(false);
      setShowProfile(false);
      setShowMatchmaking(false);
      setShowPostDeal(false);
      setShowMessages(false);
      setShowDeals(false);
      setShowConnections(false);
    } catch (err) {
      console.error('Sign out error:', err);
      throw err;
    }
  };

  const updateProfile = async (updates: Partial<User>) => {
    if (!user) return;
    try {
      await AuthService.updateProfile(user.id, updates);
      setUser(prev => prev ? { ...prev, ...updates } : null);
    } catch (err) {
      console.error('Profile update error:', err);
      throw err;
    }
  };

  const toggleProfile = () => {
    setShowProfile(prev => !prev);
    setShowMatchmaking(false);
    setShowPostDeal(false);
    setShowMessages(false);
    setShowDeals(false);
    setShowConnections(false);
  };

  const toggleMatchmaking = () => {
    setShowMatchmaking(prev => !prev);
    setShowProfile(false);
    setShowPostDeal(false);
    setShowMessages(false);
    setShowDeals(false);
    setShowConnections(false);
  };

  const togglePostDeal = () => {
    setShowPostDeal(prev => !prev);
    setShowProfile(false);
    setShowMatchmaking(false);
    setShowMessages(false);
    setShowDeals(false);
    setShowConnections(false);
  };

  const toggleMessages = () => {
    setShowMessages(prev => !prev);
    setShowProfile(false);
    setShowMatchmaking(false);
    setShowPostDeal(false);
    setShowDeals(false);
    setShowConnections(false);
  };

  const toggleDeals = () => {
    setShowDeals(prev => !prev);
    setShowProfile(false);
    setShowMatchmaking(false);
    setShowPostDeal(false);
    setShowMessages(false);
    setShowConnections(false);
  };

  const toggleConnections = () => {
    setShowConnections(prev => !prev);
    setShowProfile(false);
    setShowMatchmaking(false);
    setShowPostDeal(false);
    setShowMessages(false);
    setShowDeals(false);
  };

  return (
    <AuthContext.Provider value={{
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
      error,
      setShowAuth,
      signIn,
      signUp,
      signOut,
      toggleProfile,
      toggleMatchmaking,
      togglePostDeal,
      toggleMessages,
      toggleDeals,
      toggleConnections,
      updateProfile
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}