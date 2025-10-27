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

-- Enable RLS
ALTER TABLE auth_errors ENABLE ROW LEVEL SECURITY;

-- Drop existing policy if it exists
DROP POLICY IF EXISTS "Admin can view auth errors" ON auth_errors;

-- Create policy for auth errors
CREATE POLICY "Admin can view auth errors"
  ON auth_errors FOR SELECT
  USING (auth.uid() IN (
    SELECT id FROM auth.users WHERE raw_user_meta_data->>'role' = 'admin'
  ));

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
  RAISE WARNING 'Error in handle_auth_error: %', SQLERRM;
  RETURN NEW;
END;
$$;

-- Create function to handle profile updates
CREATE OR REPLACE FUNCTION handle_profile_updated()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = NOW();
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

-- Drop existing indexes to avoid conflicts
DROP INDEX IF EXISTS idx_auth_errors_user;
DROP INDEX IF EXISTS idx_auth_errors_type;

-- Create indexes for auth_errors
CREATE INDEX idx_auth_errors_user ON auth_errors(user_id, created_at DESC);
CREATE INDEX idx_auth_errors_type ON auth_errors(error_type, created_at DESC);

-- Create trigger for profile updates
DROP TRIGGER IF EXISTS on_profile_updated ON profiles;
CREATE TRIGGER on_profile_updated
  BEFORE UPDATE ON profiles
  FOR EACH ROW
  EXECUTE FUNCTION handle_profile_updated();

-- Create triggers for auth
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION handle_auth_user_created();

CREATE TRIGGER on_auth_user_error
  AFTER INSERT OR UPDATE ON auth.users
  FOR EACH ROW
  WHEN (NEW.last_sign_in_at IS NULL)
  EXECUTE FUNCTION handle_auth_error('AUTH_ERROR');