-- Drop duplicate index
DROP INDEX IF EXISTS profiles_role_idx;

-- Keep idx_profiles_role as the primary index for role queries
COMMENT ON INDEX idx_profiles_role IS 'Primary index for role-based queries';

-- Add additional optimized indexes for common query patterns
CREATE INDEX IF NOT EXISTS idx_profiles_verified ON profiles(verified) WHERE verified = true;
CREATE INDEX IF NOT EXISTS idx_profiles_onboarding ON profiles(id) WHERE onboarding_completed = true;

-- Add index for combined role and location queries
CREATE INDEX IF NOT EXISTS idx_profiles_role_location ON profiles(role, (location->>'state'));

-- Analyze table to update statistics
ANALYZE profiles;