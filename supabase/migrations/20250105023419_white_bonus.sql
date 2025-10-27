-- Add onboarding_completed column to profiles
ALTER TABLE profiles 
ADD COLUMN IF NOT EXISTS onboarding_completed boolean DEFAULT false;

-- Create index for faster onboarding status lookups
CREATE INDEX IF NOT EXISTS idx_profiles_onboarding ON profiles(id, onboarding_completed);

-- Add missing columns for role-specific data
ALTER TABLE profiles
ADD COLUMN IF NOT EXISTS deal_size_min numeric,
ADD COLUMN IF NOT EXISTS deal_size_max numeric,
ADD COLUMN IF NOT EXISTS loan_types text[],
ADD COLUMN IF NOT EXISTS closing_time text,
ADD COLUMN IF NOT EXISTS client_type text,
ADD COLUMN IF NOT EXISTS specialization text;