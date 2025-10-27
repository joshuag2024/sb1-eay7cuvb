-- Drop existing triggers and functions
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
DROP TRIGGER IF EXISTS on_profile_updated ON profiles;
DROP FUNCTION IF EXISTS handle_new_user() CASCADE;
DROP FUNCTION IF EXISTS handle_profile_updated() CASCADE;

-- Create error logging table
CREATE TABLE IF NOT EXISTS auth_errors (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id uuid REFERENCES auth.users(id),
    error_type text NOT NULL,
    error_message text,
    stack_trace text,
    created_at timestamptz DEFAULT now()
);

-- Drop and recreate profiles table
DROP TABLE IF EXISTS profiles CASCADE;

CREATE TABLE profiles (
    id uuid PRIMARY KEY,
    email text NOT NULL,
    name text,
    role text NOT NULL DEFAULT 'investor',
    avatar_url text,
    location text,
    experience text,
    verified boolean DEFAULT false,
    linkedin_verified boolean DEFAULT false,
    investment_goals text[] DEFAULT '{}',
    onboarding_completed boolean DEFAULT false,
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now(),
    CONSTRAINT profiles_id_fkey FOREIGN KEY (id) 
        REFERENCES auth.users(id) 
        ON DELETE CASCADE 
        DEFERRABLE INITIALLY DEFERRED,
    CONSTRAINT profiles_role_check CHECK (role IN ('investor', 'lender', 'broker', 'wholesaler')),
    CONSTRAINT profiles_email_check CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$')
);

-- Enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE auth_errors ENABLE ROW LEVEL SECURITY;

-- Create function to handle profile updates
CREATE OR REPLACE FUNCTION handle_profile_updated()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for profile updates
DO $$ 
BEGIN
    DROP TRIGGER IF EXISTS on_profile_updated ON profiles;
    CREATE TRIGGER on_profile_updated
        BEFORE UPDATE ON profiles
        FOR EACH ROW
        EXECUTE FUNCTION handle_profile_updated();
END $$;

-- Create robust function to handle new user creation
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER 
SECURITY DEFINER
SET search_path = public
LANGUAGE plpgsql
AS $$
DECLARE
    retries integer := 0;
    max_retries constant integer := 3;
    profile_exists boolean;
    error_details text;
BEGIN
    -- Retry loop for profile creation
    WHILE retries < max_retries LOOP
        BEGIN
            -- Check if profile already exists
            SELECT EXISTS (
                SELECT 1 FROM profiles WHERE id = NEW.id
            ) INTO profile_exists;

            IF NOT profile_exists THEN
                -- Create profile
                INSERT INTO public.profiles (
                    id,
                    email,
                    name,
                    role
                )
                VALUES (
                    NEW.id,
                    NEW.email,
                    COALESCE(NEW.raw_user_meta_data->>'name', split_part(NEW.email, '@', 1)),
                    COALESCE(NEW.raw_user_meta_data->>'role', 'investor')
                )
                ON CONFLICT (id) DO UPDATE
                SET 
                    email = EXCLUDED.email,
                    name = EXCLUDED.name,
                    updated_at = now()
                WHERE profiles.id = EXCLUDED.id;
                
                -- Profile created successfully
                RETURN NEW;
            ELSE
                -- Profile exists, return successfully
                RETURN NEW;
            END IF;

        EXCEPTION WHEN OTHERS THEN
            -- Get error details
            GET STACKED DIAGNOSTICS error_details = PG_EXCEPTION_CONTEXT;
            
            -- Log error
            BEGIN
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
            EXCEPTION WHEN OTHERS THEN
                -- Ignore error logging failures
                NULL;
            END;
            
            -- Increment retry counter
            retries := retries + 1;
            
            IF retries < max_retries THEN
                -- Exponential backoff
                PERFORM pg_sleep(power(2, retries - 1) * 0.1);
                CONTINUE;
            END IF;
        END;
    END LOOP;

    -- If all retries failed, still return NEW to allow user creation
    RETURN NEW;
END;
$$;

-- Create trigger for new user creation
DO $$
BEGIN
    DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
    CREATE TRIGGER on_auth_user_created
        AFTER INSERT ON auth.users
        FOR EACH ROW
        EXECUTE FUNCTION handle_new_user();
END $$;

-- Create indexes for performance
DROP INDEX IF EXISTS idx_profiles_lookup;
DROP INDEX IF EXISTS idx_auth_errors_user;

CREATE INDEX idx_profiles_lookup ON profiles(id, email, role);
CREATE INDEX idx_auth_errors_user ON auth_errors(user_id, created_at DESC);

-- Create RLS policies
DO $$ 
BEGIN
    -- Drop existing policies
    DROP POLICY IF EXISTS "Public profiles are viewable by everyone" ON profiles;
    DROP POLICY IF EXISTS "Users can update own profile" ON profiles;
    DROP POLICY IF EXISTS "Users can insert own profile" ON profiles;
    DROP POLICY IF EXISTS "Admin can view auth errors" ON auth_errors;
    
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

    CREATE POLICY "Admin can view auth errors"
        ON auth_errors FOR SELECT
        USING (auth.uid() IN (
            SELECT id FROM auth.users WHERE raw_user_meta_data->>'role' = 'admin'
        ));
END $$;