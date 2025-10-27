import { MockAuthService } from '../mock/mockAuthService';
import { UnifiedService } from '../unified/unifiedService';
import type { User } from '../../types';

export class AuthService {
  static async signUp(email: string, password: string, name: string) {
    try {
      // Input validation
      if (!email?.trim()) throw new Error('Email is required');
      if (!password?.trim()) throw new Error('Password is required');
      if (!name?.trim()) throw new Error('Name is required');
      if (password.length < 8) throw new Error('Password must be at least 8 characters');

      // Email format validation
      const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
      if (!emailRegex.test(email)) {
        throw new Error('Invalid email format');
      }

      // Use mock service instead of Supabase
      return await UnifiedService.signUp(email, password, name);
    } catch (error) {
      console.error('Sign up error:', error);
      
      if (error instanceof Error) {
        throw error;
      }
      
      throw new Error('Failed to create account. Please try again later.');
    }
  }

  static async signIn(email: string, password: string) {
    try {
      if (!email?.trim()) throw new Error('Email is required');
      if (!password?.trim()) throw new Error('Password is required');

      // Use mock service instead of Supabase
      return await UnifiedService.signIn(email, password);
    } catch (error) {
      console.error('Sign in error:', error);
      
      if (error instanceof Error) {
        throw error;
      }
      
      throw new Error('Failed to sign in. Please try again later.');
    }
  }

  static async signOut() {
    try {
      // Use mock service instead of Supabase
      await UnifiedService.signOut();
    } catch (error) {
      console.error('Sign out error:', error);
      throw new Error('Failed to sign out. Please try again.');
    }
  }

  static async getProfile(userId: string): Promise<User | null> {
    try {
      // Use mock service instead of Supabase
      return await UnifiedService.getProfile(userId);
    } catch (error) {
      console.error('Failed to get profile:', error);
      return null;
    }
  }

  static async updateProfile(userId: string, updates: Partial<User>): Promise<void> {
    try {
      await UnifiedService.updateProfile(userId, updates);
    } catch (error) {
      console.error('Failed to update profile:', error);
      throw error;
    }
  }
}