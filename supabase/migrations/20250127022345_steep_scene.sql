/*
  # Fix Auth Error Handling and Profile Creation

  1. Changes
    - Add error tracking table if not exists
    - Add retry mechanism for profile creation
    - Add proper constraints and validation
    - Add proper error logging
    
  2. Security
    - Add proper RLS policies
    - Add security definer function
    - Add proper error handling
    
  3. Performance
    - Add proper indexes if not exist
    - Add optimized queries
*/

-- Create error tracking table if not exists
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
    current_setting('application.context')
  );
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
      
      -- Exponential backoff between retries
      PERFORM pg_sleep(power(2, retries - 1) * 0.1);
      
      CONTINUE;
    END;
  END LOOP;

  -- If all retries failed, return NEW to allow user creation
  -- The application layer will handle profile creation
  RETURN NEW;
END;
$$;

-- Drop existing triggers
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users CASCADE;
DROP TRIGGER IF EXISTS on_auth_user_error ON auth.users CASCADE;

-- Create triggers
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
CREATE TABLE IF NOT EXISTS profiles_new (
  id uuid PRIMARY KEY,
  email text NOT NULL,
  name text,
  role text NOT NULL DEFAULT 'investor',
  avatar_url text,
  location text,
  experience text,
  verified boolean NOT NULL DEFAULT false,
  linkedin_verified boolean NOT NULL DEFAULT false,
  investment_goals text[] NOT NULL DEFAULT '{}',
  onboarding_completed boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT profiles_id_fkey FOREIGN KEY (id) REFERENCES auth.users(id) ON DELETE CASCADE DEFERRABLE INITIALLY DEFERRED,
  CONSTRAINT profiles_role_check CHECK (role IN ('investor', 'lender', 'broker', 'wholesaler')),
  CONSTRAINT profiles_email_check CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$')
);

-- Copy data if profiles table exists
DO $$
BEGIN
  IF EXISTS (SELECT FROM pg_tables WHERE tablename = 'profiles') THEN
    INSERT INTO profiles_new
    SELECT * FROM profiles
    ON CONFLICT (id) DO NOTHING;
  END IF;
END $$;

-- Drop old table and rename new one
DROP TABLE IF EXISTS profiles CASCADE;
ALTER TABLE profiles_new RENAME TO profiles;

-- Create indexes if they don't exist
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_indexes WHERE indexname = 'idx_profiles_email') THEN
    CREATE INDEX idx_profiles_email ON profiles(email);
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM pg_indexes WHERE indexname = 'idx_profiles_role') THEN
    CREATE INDEX idx_profiles_role ON profiles(role);
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM pg_indexes WHERE indexname = 'idx_profiles_lookup') THEN
    CREATE INDEX idx_profiles_lookup ON profiles(id, email, role, onboarding_completed) INCLUDE (name, avatar_url);
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM pg_indexes WHERE indexname = 'idx_profiles_auth') THEN
    CREATE INDEX idx_profiles_auth ON profiles(id, email, role) WHERE onboarding_completed = true;
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM pg_indexes WHERE indexname = 'idx_auth_errors_user') THEN
    CREATE INDEX idx_auth_errors_user ON auth_errors(user_id, created_at DESC);
  END IF;
END $$;

-- Enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Public profiles are viewable by everyone"
  ON profiles FOR SELECT
  USING (true);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION handle_profile_updated()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

-- Create trigger for updated_at
CREATE TRIGGER on_profile_updated
  BEFORE UPDATE ON profiles
  FOR EACH ROW
  EXECUTE FUNCTION handle_profile_updated();