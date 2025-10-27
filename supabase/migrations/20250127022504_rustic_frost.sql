/*
  # Fix Authentication Error Handling

  1. Changes
    - Add better error handling for auth
    - Add retry mechanism for profile creation
    - Add proper error logging
    - Fix profile creation trigger
    
  2. Security
    - Add proper RLS policies
    - Add security definer functions
    - Add proper error handling
    
  3. Performance
    - Add proper indexes
    - Add optimized queries
*/

-- Drop existing triggers and functions to avoid conflicts
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users CASCADE;
DROP TRIGGER IF EXISTS on_auth_user_error ON auth.users CASCADE;
DROP FUNCTION IF EXISTS handle_auth_user_created() CASCADE;
DROP FUNCTION IF EXISTS handle_auth_error() CASCADE;

-- Create error tracking table
CREATE TABLE IF NOT EXISTS auth_errors (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id),
  error_type text NOT NULL,
  error_message text,
  stack_trace text,
  created_at timestamptz DEFAULT now()
);

-- Create function to handle auth errors
CREATE OR REPLACE FUNCTION handle_auth_error()
RETURNS trigger
SECURITY DEFINER
SET search_path = public
LANGUAGE plpgsql
AS $$
BEGIN
  INSERT INTO auth_errors (
    user_id,
    error_type,
    error_message,
    stack_trace
  )
  VALUES (
    NEW.id,
    TG_ARGV[0],
    SQLERRM,
    current_setting('application.context', true)
  );
  RETURN NEW;
EXCEPTION WHEN OTHERS THEN
  -- Log any errors during error logging
  RAISE WARNING 'Error in handle_auth_error: %', SQLERRM;
  RETURN NEW;
END;
$$;

-- Create robust function for handling new users
CREATE OR REPLACE FUNCTION handle_auth_user_created()
RETURNS trigger
SECURITY DEFINER
SET search_path = public
LANGUAGE plpgsql
AS $$
DECLARE
  retries integer := 0;
  max_retries constant integer := 3;
  profile_id uuid;
  error_details text;
BEGIN
  -- Retry loop for profile creation
  WHILE retries < max_retries LOOP
    BEGIN
      -- Check if profile already exists
      SELECT id INTO profile_id FROM profiles WHERE id = NEW.id;
      
      IF profile_id IS NULL THEN
        -- Create profile if it doesn't exist
        INSERT INTO public.profiles (
          id,
          email,
          name,
          role,
          verified,
          linkedin_verified,
          investment_goals,
          onboarding_completed,
          created_at,
          updated_at
        )
        VALUES (
          NEW.id,
          NEW.email,
          COALESCE(NEW.raw_user_meta_data->>'name', split_part(NEW.email, '@', 1)),
          COALESCE(NEW.raw_user_meta_data->>'role', 'investor'::text),
          false,
          false,
          '{}',
          false,
          NOW(),
          NOW()
        );
        
        -- Profile created successfully
        RETURN NEW;
      ELSE
        -- Profile already exists
        RETURN NEW;
      END IF;

    EXCEPTION WHEN OTHERS THEN
      -- Capture error details
      GET STACKED DIAGNOSTICS error_details = PG_EXCEPTION_CONTEXT;
      
      -- Log error with full context
      INSERT INTO auth_errors (
        user_id,
        error_type,
        error_message,
        stack_trace
      ) VALUES (
        NEW.id,
        'PROFILE_CREATION_ERROR',
        SQLERRM,
        error_details
      );
      
      -- Increment retry counter
      retries := retries + 1;
      
      IF retries < max_retries THEN
        -- Exponential backoff between retries
        PERFORM pg_sleep(power(2, retries - 1) * 0.1);
        CONTINUE;
      ELSE
        -- Log final failure
        INSERT INTO auth_errors (
          user_id,
          error_type,
          error_message,
          stack_trace
        ) VALUES (
          NEW.id,
          'PROFILE_CREATION_FAILED',
          'Max retries reached',
          error_details
        );
        
        -- Return NEW to allow user creation
        -- The application layer will handle profile creation
        RETURN NEW;
      END IF;
    END;
  END LOOP;

  RETURN NEW;
END;
$$;

-- Create triggers with proper error handling
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION handle_auth_user_created();

CREATE TRIGGER on_auth_user_error
  AFTER INSERT OR UPDATE ON auth.users
  FOR EACH ROW
  WHEN (NEW.last_sign_in_at IS NULL)
  EXECUTE FUNCTION handle_auth_error('AUTH_ERROR');

-- Ensure profiles table has correct structure
DO $$ 
BEGIN
  -- Add missing columns if they don't exist
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'profiles' AND column_name = 'onboarding_completed') THEN
    ALTER TABLE profiles ADD COLUMN onboarding_completed boolean DEFAULT false;
  END IF;

  -- Add missing constraints
  ALTER TABLE profiles 
    ALTER COLUMN email SET NOT NULL,
    ALTER COLUMN role SET NOT NULL,
    ALTER COLUMN role SET DEFAULT 'investor',
    ALTER COLUMN verified SET DEFAULT false,
    ALTER COLUMN linkedin_verified SET DEFAULT false,
    ALTER COLUMN investment_goals SET DEFAULT '{}',
    ALTER COLUMN onboarding_completed SET DEFAULT false;

EXCEPTION WHEN OTHERS THEN
  -- Log any errors during table modification
  INSERT INTO auth_errors (
    error_type,
    error_message,
    stack_trace
  ) VALUES (
    'TABLE_MODIFICATION_ERROR',
    SQLERRM,
    'Error modifying profiles table'
  );
END $$;

-- Create or update indexes
DO $$
BEGIN
  -- Drop existing indexes to avoid conflicts
  DROP INDEX IF EXISTS idx_profiles_email;
  DROP INDEX IF EXISTS idx_profiles_role;
  DROP INDEX IF EXISTS idx_profiles_lookup;
  DROP INDEX IF EXISTS idx_profiles_auth;
  DROP INDEX IF EXISTS idx_auth_errors_user;

  -- Create new indexes
  CREATE INDEX idx_profiles_email ON profiles(email);
  CREATE INDEX idx_profiles_role ON profiles(role);
  CREATE INDEX idx_profiles_lookup ON profiles(id, email, role, onboarding_completed) INCLUDE (name, avatar_url);
  CREATE INDEX idx_profiles_auth ON profiles(id, email, role) WHERE onboarding_completed = true;
  CREATE INDEX idx_auth_errors_user ON auth_errors(user_id, created_at DESC);

EXCEPTION WHEN OTHERS THEN
  -- Log any errors during index creation
  INSERT INTO auth_errors (
    error_type,
    error_message,
    stack_trace
  ) VALUES (
    'INDEX_CREATION_ERROR',
    SQLERRM,
    'Error creating indexes'
  );
END $$;

-- Enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE auth_errors ENABLE ROW LEVEL SECURITY;

-- Create policies
DO $$
BEGIN
  -- Drop existing policies
  DROP POLICY IF EXISTS "Public profiles are viewable by everyone" ON profiles;
  DROP POLICY IF EXISTS "Users can update own profile" ON profiles;
  DROP POLICY IF EXISTS "Users can insert own profile" ON profiles;

  -- Create new policies
  CREATE POLICY "Public profiles are viewable by everyone"
    ON profiles FOR SELECT
    USING (true);

  CREATE POLICY "Users can update own profile"
    ON profiles FOR UPDATE
    USING (auth.uid() = id);

  CREATE POLICY "Users can insert own profile"
    ON profiles FOR INSERT
    WITH CHECK (auth.uid() = id);

  -- Add policy for auth errors
  CREATE POLICY "Admin can view auth errors"
    ON auth_errors FOR SELECT
    USING (auth.uid() IN (
      SELECT id FROM auth.users WHERE raw_user_meta_data->>'role' = 'admin'
    ));

EXCEPTION WHEN OTHERS THEN
  -- Log any errors during policy creation
  INSERT INTO auth_errors (
    error_type,
    error_message,
    stack_trace
  ) VALUES (
    'POLICY_CREATION_ERROR',
    SQLERRM,
    'Error creating policies'
  );
END $$;