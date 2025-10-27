-- Add onboarding_completed column if it doesn't exist
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'profiles' AND column_name = 'onboarding_completed') THEN
        ALTER TABLE profiles ADD COLUMN onboarding_completed boolean DEFAULT false;
    END IF;
END $$;

-- Drop existing duplicate indexes
DROP INDEX IF EXISTS idx_profiles_role;
DROP INDEX IF EXISTS idx_conversations_participants;
DROP INDEX IF EXISTS profiles_email_idx;

-- Optimize auth-related queries
CREATE INDEX IF NOT EXISTS idx_profiles_auth ON profiles(id, email, role)
WHERE id IS NOT NULL;

-- Add composite index for profile lookups
CREATE INDEX IF NOT EXISTS idx_profiles_lookup 
ON profiles(id, email, role, onboarding_completed)
INCLUDE (name, avatar_url, location);

-- Add partial index for active profiles
CREATE INDEX IF NOT EXISTS idx_active_profiles 
ON profiles(id, role)
WHERE onboarding_completed = true;

-- Optimize session handling with simpler index
CREATE INDEX IF NOT EXISTS idx_profiles_session 
ON profiles(id, updated_at);

-- Add function to safely handle profile creation
CREATE OR REPLACE FUNCTION safely_create_profile()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, email, role, created_at, updated_at)
  VALUES (
    NEW.id,
    NEW.email,
    'investor',
    NOW(),
    NOW()
  )
  ON CONFLICT (id) DO UPDATE
  SET 
    email = EXCLUDED.email,
    updated_at = NOW()
  WHERE profiles.id = EXCLUDED.id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for automatic profile creation
DROP TRIGGER IF EXISTS create_profile_on_signup ON auth.users;
CREATE TRIGGER create_profile_on_signup
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION safely_create_profile();

-- Add RLS policies with proper indexes
DROP POLICY IF EXISTS "Users can read own profile" ON profiles;
CREATE POLICY "Users can read own profile"
ON profiles FOR SELECT
USING (
  auth.uid() = id
);

DROP POLICY IF EXISTS "Users can update own profile" ON profiles;
CREATE POLICY "Users can update own profile"
ON profiles FOR UPDATE
USING (
  auth.uid() = id
);

-- Add error tracking table
CREATE TABLE IF NOT EXISTS auth_errors (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id),
  error_type text NOT NULL,
  error_message text,
  created_at timestamptz DEFAULT now()
);

-- Add index for error tracking
CREATE INDEX IF NOT EXISTS idx_auth_errors_recent 
ON auth_errors(user_id, created_at DESC);

-- Add monitoring function
CREATE OR REPLACE FUNCTION log_auth_error(
  p_user_id uuid,
  p_error_type text,
  p_error_message text
)
RETURNS void AS $$
BEGIN
  INSERT INTO auth_errors (user_id, error_type, error_message)
  VALUES (p_user_id, p_error_type, p_error_message);
END;
$$ LANGUAGE plpgsql;

-- Add health check function
CREATE OR REPLACE FUNCTION check_auth_health()
RETURNS TABLE (
  status text,
  active_sessions bigint,
  error_count bigint
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    CASE 
      WHEN EXISTS (
        SELECT 1 
        FROM auth_errors
        WHERE created_at > NOW() - INTERVAL '5 minutes'
      ) THEN 'degraded'
      ELSE 'healthy'
    END as status,
    COUNT(DISTINCT u.id) as active_sessions,
    COUNT(DISTINCT e.id) as error_count
  FROM auth.users u
  LEFT JOIN auth_errors e ON e.created_at > NOW() - INTERVAL '1 hour';
END;
$$ LANGUAGE plpgsql;

-- Update statistics
ANALYZE profiles;
ANALYZE auth_errors;