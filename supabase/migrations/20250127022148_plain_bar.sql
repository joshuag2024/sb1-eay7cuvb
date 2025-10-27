/*
  # Fix Authentication Profile Creation

  1. Changes
    - Drop existing triggers and functions with CASCADE
    - Recreate profiles table with proper constraints
    - Add robust error handling for profile creation
    - Add proper indexes and RLS policies
    
  2. Security
    - Enable RLS on profiles table
    - Add proper RLS policies for profile access
    - Add security definer function for profile creation
    
  3. Performance
    - Add proper indexes for common queries
    - Add composite indexes for profile lookups
*/

-- Drop existing objects with CASCADE to handle dependencies
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users CASCADE;
DROP TRIGGER IF EXISTS on_profile_updated ON profiles CASCADE;
DROP FUNCTION IF EXISTS handle_auth_user_created() CASCADE;
DROP FUNCTION IF EXISTS handle_profile_updated() CASCADE;

-- Create auth_errors table for error logging
CREATE TABLE IF NOT EXISTS auth_errors (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id),
  error_type text NOT NULL,
  error_message text,
  created_at timestamptz DEFAULT now()
);

-- Create more robust function for handling new users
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
        
        -- If we get here, profile was created successfully
        RETURN NEW;
      ELSE
        -- Profile already exists
        RETURN NEW;
      END IF;

    EXCEPTION WHEN OTHERS THEN
      -- Log error
      INSERT INTO auth_errors (
        user_id,
        error_type,
        error_message
      ) VALUES (
        NEW.id,
        'PROFILE_CREATION_ERROR',
        'Error creating profile: ' || SQLERRM
      );
      
      -- Increment retry counter
      retries := retries + 1;
      
      -- Wait briefly before retrying (10ms, 100ms, 1000ms)
      PERFORM pg_sleep(power(10, retries - 3));
      
      -- Continue to next retry
      CONTINUE;
    END;
  END LOOP;

  -- If we get here, all retries failed but we still want to create the user
  -- The application layer will handle creating the profile
  RETURN NEW;
END;
$$;

-- Recreate trigger
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION handle_auth_user_created();

-- Ensure profiles table has correct structure
ALTER TABLE profiles DROP CONSTRAINT IF EXISTS profiles_pkey CASCADE;
ALTER TABLE profiles DROP CONSTRAINT IF EXISTS profiles_id_fkey CASCADE;
ALTER TABLE profiles DROP CONSTRAINT IF EXISTS profiles_role_check CASCADE;

-- Recreate profiles table with proper constraints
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
  CONSTRAINT profiles_id_fkey FOREIGN KEY (id) REFERENCES auth.users(id) ON DELETE CASCADE,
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

-- Create indexes
CREATE INDEX idx_profiles_email ON profiles(email);
CREATE INDEX idx_profiles_role ON profiles(role);
CREATE INDEX idx_profiles_lookup ON profiles(id, email, role, onboarding_completed) INCLUDE (name, avatar_url);
CREATE INDEX idx_profiles_auth ON profiles(id, email, role) WHERE onboarding_completed = true;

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