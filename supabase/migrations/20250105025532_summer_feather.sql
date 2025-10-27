-- Add missing columns for onboarding state
ALTER TABLE profiles
ADD COLUMN IF NOT EXISTS onboarding_step integer DEFAULT 0,
ADD COLUMN IF NOT EXISTS onboarding_data jsonb DEFAULT '{}'::jsonb,
ADD COLUMN IF NOT EXISTS onboarding_completed boolean DEFAULT false;

-- Add role-specific fields
ALTER TABLE profiles
ADD COLUMN IF NOT EXISTS deal_size_min numeric,
ADD COLUMN IF NOT EXISTS deal_size_max numeric,
ADD COLUMN IF NOT EXISTS loan_types text[],
ADD COLUMN IF NOT EXISTS closing_time text,
ADD COLUMN IF NOT EXISTS client_type text,
ADD COLUMN IF NOT EXISTS specialization text;

-- Add indexes for performance
CREATE INDEX IF NOT EXISTS idx_profiles_onboarding_status 
ON profiles(id, onboarding_completed);

CREATE INDEX IF NOT EXISTS idx_profiles_onboarding_step 
ON profiles(id, onboarding_step);