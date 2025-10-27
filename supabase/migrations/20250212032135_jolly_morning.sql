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

-- Create profiles table if it doesn't exist
CREATE TABLE IF NOT EXISTS profiles (
    id uuid PRIMARY KEY,
    email text NOT NULL,
    name text,
    role text NOT NULL DEFAULT 'investor',
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now(),
    CONSTRAINT profiles_role_check CHECK (role IN ('investor', 'lender', 'broker', 'wholesaler'))
);

-- Add foreign key if it doesn't exist
DO $$ 
BEGIN 
    IF NOT EXISTS (
        SELECT 1 
        FROM information_schema.table_constraints 
        WHERE constraint_name = 'profiles_id_fkey'
    ) THEN
        ALTER TABLE profiles
        ADD CONSTRAINT profiles_id_fkey 
        FOREIGN KEY (id) 
        REFERENCES auth.users(id) 
        ON DELETE CASCADE 
        DEFERRABLE INITIALLY DEFERRED;
    END IF;
END $$;

-- Create robust profile creation function
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER 
SECURITY DEFINER
SET search_path = public
LANGUAGE plpgsql
AS $$
DECLARE
    retry_count INTEGER := 0;
    max_retries CONSTANT INTEGER := 3;
    sleep_time CONSTANT FLOAT := 0.1;
BEGIN
    -- Retry loop for profile creation
    WHILE retry_count < max_retries LOOP
        BEGIN
            INSERT INTO profiles (id, email, name, role)
            VALUES (
                NEW.id,
                NEW.email,
                COALESCE(NEW.raw_user_meta_data->>'name', split_part(NEW.email, '@', 1)),
                COALESCE(NEW.raw_user_meta_data->>'role', 'investor')
            )
            ON CONFLICT (id) DO NOTHING;

            -- If we get here, either insert succeeded or profile already exists
            RETURN NEW;

        EXCEPTION WHEN OTHERS THEN
            -- Only retry on specific errors that might be temporary
            IF retry_count < max_retries - 1 THEN
                PERFORM pg_sleep(sleep_time * power(2, retry_count));
                retry_count := retry_count + 1;
                CONTINUE;
            ELSE
                -- On final attempt, log error but don't fail
                RAISE WARNING 'Profile creation failed after % attempts: %', max_retries, SQLERRM;
                RETURN NEW;
            END IF;
        END;
    END LOOP;

    RETURN NEW;
END;
$$;

-- Recreate trigger
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW
    EXECUTE FUNCTION handle_new_user();

-- Ensure RLS is enabled
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Recreate policies
DO $$ 
BEGIN
    DROP POLICY IF EXISTS "Public profiles are viewable by everyone" ON profiles;
    DROP POLICY IF EXISTS "Users can update own profile" ON profiles;
    DROP POLICY IF EXISTS "Users can insert own profile" ON profiles;

    CREATE POLICY "Public profiles are viewable by everyone"
        ON profiles FOR SELECT
        USING (true);

    CREATE POLICY "Users can update own profile"
        ON profiles FOR UPDATE
        USING (auth.uid() = id);

    CREATE POLICY "Users can insert own profile"
        ON profiles FOR INSERT
        WITH CHECK (auth.uid() = id);
END $$;

-- Create indexes if they don't exist
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_indexes WHERE indexname = 'idx_profiles_lookup') THEN
        CREATE INDEX idx_profiles_lookup ON profiles(id, email, role);
    END IF;
END $$;