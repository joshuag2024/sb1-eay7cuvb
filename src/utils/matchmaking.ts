import type { User } from '../types';
import type { MatchPreferences } from '../types/match';

interface CompatibilityScore {
  userId: string;
  score: number;
  reasons: string[];
}

export function calculateCompatibility(
  user: User,
  potentialMatch: User,
  preferences: MatchPreferences
): CompatibilityScore {
  let score = 0;
  const reasons: string[] = [];

  // Location matching
  const inRadius = checkLocationRadius(
    user.location,
    potentialMatch.location,
    preferences.location.radius
  );
  if (inRadius) {
    score += 30;
    reasons.push('Location match');
  }

  // Property type matching
  const propertyTypeMatch = preferences.propertyTypes.some(type =>
    potentialMatch.goals.includes(type)
  );
  if (propertyTypeMatch) {
    score += 25;
    reasons.push('Property type match');
  }

  // Experience level compatibility
  const experienceMatch = checkExperienceCompatibility(
    user.experience,
    potentialMatch.experience
  );
  if (experienceMatch) {
    score += 20;
    reasons.push('Experience level match');
  }

  // Verification status
  if (potentialMatch.verified && potentialMatch.linkedInVerified) {
    score += 25;
    reasons.push('Verified user');
  }

  return {
    userId: potentialMatch.id,
    score,
    reasons
  };
}

function checkLocationRadius(
  location1: string,
  location2: string,
  radius: number
): boolean {
  // Simplified for MVP - just check state match
  const state1 = location1.split(',')[1]?.trim();
  const state2 = location2.split(',')[1]?.trim();
  return state1 === state2;
}

function checkExperienceCompatibility(exp1: string, exp2: string): boolean {
  const experienceLevels = ['0-2', '3-5', '5-10', '10+'];
  const level1 = experienceLevels.indexOf(exp1);
  const level2 = experienceLevels.indexOf(exp2);
  return Math.abs(level1 - level2) <= 1;
}