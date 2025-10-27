-- Drop existing onboarding columns to ensure clean state
ALTER TABLE profiles 
DROP COLUMN IF EXISTS onboarding_step,
DROP COLUMN IF EXISTS onboarding_data,
DROP COLUMN IF EXISTS onboarding_completed;

-- Add onboarding columns with correct types
ALTER TABLE profiles
ADD COLUMN onboarding_step integer DEFAULT 0,
ADD COLUMN onboarding_data jsonb DEFAULT '{}'::jsonb,
ADD COLUMN onboarding_completed boolean DEFAULT false;

-- Add role-specific fields if they don't exist
ALTER TABLE profiles
ADD COLUMN IF NOT EXISTS deal_size_min numeric,
ADD COLUMN IF NOT EXISTS deal_size_max numeric,
ADD COLUMN IF NOT EXISTS loan_types text[],
ADD COLUMN IF NOT EXISTS closing_time text,
ADD COLUMN IF NOT EXISTS client_type text,
ADD COLUMN IF NOT EXISTS specialization text;

-- Recreate indexes for performance
DROP INDEX IF EXISTS idx_profiles_onboarding_status;
DROP INDEX IF EXISTS idx_profiles_onboarding_step;

CREATE INDEX idx_profiles_onboarding_status ON profiles(id, onboarding_completed);
CREATE INDEX idx_profiles_onboarding_step ON profiles(id, onboarding_step);

-- Update existing profiles to have default values
UPDATE profiles 
SET 
  onboarding_step = 0,
  onboarding_data = '{}'::jsonb,
  onboarding_completed = false
WHERE onboarding_step IS NULL;