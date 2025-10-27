-- Add missing columns for onboarding
ALTER TABLE profiles
ADD COLUMN IF NOT EXISTS onboarding_step integer DEFAULT 0,
ADD COLUMN IF NOT EXISTS onboarding_data jsonb DEFAULT '{}'::jsonb,
ADD COLUMN IF NOT EXISTS onboarding_completed boolean DEFAULT false;

-- Add indexes for performance
CREATE INDEX IF NOT EXISTS idx_profiles_onboarding_status 
ON profiles(id, onboarding_completed);

CREATE INDEX IF NOT EXISTS idx_profiles_onboarding_step 
ON profiles(id, onboarding_step);