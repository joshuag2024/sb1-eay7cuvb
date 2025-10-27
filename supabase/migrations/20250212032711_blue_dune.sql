-- Drop existing objects cleanly
DO $$ 
BEGIN
    -- Drop triggers if they exist
    IF EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'on_auth_user_created') THEN
        DROP TRIGGER on_auth_user_created ON auth.users;
    END IF;

    -- Drop functions if they exist
    DROP FUNCTION IF EXISTS handle_new_user() CASCADE;
END $$;

-- Create error logging table
CREATE TABLE IF NOT EXISTS auth_errors (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id uuid,
    error_type text NOT NULL,
    error_message text,
    created_at timestamptz DEFAULT now()
);

-- Create profiles table with minimal required structure
CREATE TABLE IF NOT EXISTS profiles (
    id uuid PRIMARY KEY,
    email text NOT NULL,
    name text,
    role text NOT NULL DEFAULT 'investor',
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now(),
    CONSTRAINT profiles_role_check CHECK (role IN ('investor', 'lender', 'broker', 'wholesaler'))
);

-- Add foreign key with deferred constraint
ALTER TABLE profiles
    DROP CONSTRAINT IF EXISTS profiles_id_fkey,
    ADD CONSTRAINT profiles_id_fkey 
    FOREIGN KEY (id) 
    REFERENCES auth.users(id) 
    ON DELETE CASCADE 
    DEFERRABLE INITIALLY DEFERRED;

-- Create function to handle new user creation with enhanced error handling
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER 
SECURITY DEFINER
SET search_path = public
LANGUAGE plpgsql
AS $$
DECLARE
    profile_exists boolean;
    error_details text;
BEGIN
    -- Check if profile already exists
    SELECT EXISTS (
        SELECT 1 FROM profiles WHERE id = NEW.id
    ) INTO profile_exists;

    IF NOT profile_exists THEN
        BEGIN
            INSERT INTO profiles (id, email, name, role)
            VALUES (
                NEW.id,
                NEW.email,
                COALESCE(NEW.raw_user_meta_data->>'name', split_part(NEW.email, '@', 1)),
                'investor'
            );

            -- Log successful creation
            INSERT INTO auth_errors (
                user_id,
                error_type,
                error_message
            ) VALUES (
                NEW.id,
                'PROFILE_CREATION_SUCCESS',
                'Profile created successfully'
            );

        EXCEPTION WHEN OTHERS THEN
            -- Log the error
            GET STACKED DIAGNOSTICS error_details = PG_EXCEPTION_DETAIL;
            
            INSERT INTO auth_errors (
                user_id,
                error_type,
                error_message
            ) VALUES (
                NEW.id,
                'PROFILE_CREATION_ERROR',
                error_details
            );

            -- Don't raise an exception, let the user creation complete
            RAISE WARNING 'Profile creation failed: %', SQLERRM;
        END;
    END IF;

    RETURN NEW;
END;
$$;

-- Create trigger for new user creation
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW
    EXECUTE FUNCTION handle_new_user();

-- Enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE auth_errors ENABLE ROW LEVEL SECURITY;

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
        USING (true);
END $$;

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_profiles_lookup ON profiles(id, email, role);
CREATE INDEX IF NOT EXISTS idx_auth_errors_user ON auth_errors(user_id, created_at DESC);

-- Grant necessary permissions
GRANT ALL ON profiles TO authenticated;
GRANT ALL ON auth_errors TO authenticated;