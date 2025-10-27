-- Drop existing triggers and functions
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
DROP FUNCTION IF EXISTS handle_auth_user_created();

-- Create improved function for handling new users
CREATE OR REPLACE FUNCTION handle_auth_user_created()
RETURNS trigger
SECURITY DEFINER
SET search_path = public
LANGUAGE plpgsql
AS $$
DECLARE
  profile_exists boolean;
BEGIN
  -- Check if profile already exists
  SELECT EXISTS (
    SELECT 1 FROM profiles WHERE id = NEW.id
  ) INTO profile_exists;

  -- Only create profile if it doesn't exist
  IF NOT profile_exists THEN
    BEGIN
      INSERT INTO public.profiles (
        id,
        email,
        name,
        role,
        created_at,
        updated_at
      )
      VALUES (
        NEW.id,
        NEW.email,
        COALESCE(NEW.raw_user_meta_data->>'name', split_part(NEW.email, '@', 1)),
        COALESCE(NEW.raw_user_meta_data->>'role', 'investor'::text),
        NOW(),
        NOW()
      );
    EXCEPTION WHEN OTHERS THEN
      -- Log error details
      RAISE WARNING 'Error creating profile for user %: %', NEW.id, SQLERRM;
      -- Continue with user creation even if profile creation fails
      -- The profile can be created later through the application
      RETURN NEW;
    END;
  END IF;

  RETURN NEW;
END;
$$;

-- Recreate trigger with error handling
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION handle_auth_user_created();

-- Ensure profiles table has correct schema
ALTER TABLE profiles 
ALTER COLUMN role SET DEFAULT 'investor',
ALTER COLUMN verified SET DEFAULT false,
ALTER COLUMN linkedin_verified SET DEFAULT false,
ALTER COLUMN investment_goals SET DEFAULT '{}',
ALTER COLUMN onboarding_completed SET DEFAULT false;

-- Add NOT NULL constraints where appropriate
ALTER TABLE profiles
ALTER COLUMN email SET NOT NULL,
ALTER COLUMN role SET NOT NULL;

-- Create error logging table
CREATE TABLE IF NOT EXISTS auth_errors (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id),
  error_type text NOT NULL,
  error_message text,
  created_at timestamptz DEFAULT now()
);

-- Function to log auth errors
CREATE OR REPLACE FUNCTION log_auth_error(
  p_user_id uuid,
  p_error_type text,
  p_error_message text
)
RETURNS void
LANGUAGE plpgsql
AS $$
BEGIN
  INSERT INTO auth_errors (user_id, error_type, error_message)
  VALUES (p_user_id, p_error_type, p_error_message);
END;
$$;

-- Add indexes for better performance
CREATE INDEX IF NOT EXISTS idx_profiles_lookup 
ON profiles(id, email, role, onboarding_completed)
INCLUDE (name, avatar_url);

CREATE INDEX IF NOT EXISTS idx_auth_errors_user 
ON auth_errors(user_id, created_at DESC);