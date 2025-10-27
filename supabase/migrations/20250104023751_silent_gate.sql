/*
  # Database Schema for Core Tables
  
  1. Tables
    - users (core user data)
    - deals (property listings)
    - deal_images (property photos)
    
  2. Features
    - Row Level Security (RLS) enabled
    - Automatic updated_at timestamps
    - Referential integrity with CASCADE deletes
    - Role validation
    - Price and ROI constraints
*/

-- Create users table
CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT auth.uid(),
  email text UNIQUE NOT NULL,
  name text,
  role text CHECK (role IN ('investor', 'lender', 'broker', 'wholesaler')),
  avatar_url text,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS and create policies for users table
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE tablename = 'users' AND policyname = 'Users can read own data'
  ) THEN
    CREATE POLICY "Users can read own data" ON users
      FOR SELECT USING (auth.uid() = id);
  END IF;
  
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE tablename = 'users' AND policyname = 'Users can update own data'
  ) THEN
    CREATE POLICY "Users can update own data" ON users
      FOR UPDATE USING (auth.uid() = id);
  END IF;
END $$;

-- Create deals table
CREATE TABLE IF NOT EXISTS deals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  title text NOT NULL,
  description text,
  price numeric NOT NULL CHECK (price >= 0),
  property_type text NOT NULL,
  roi numeric NOT NULL CHECK (roi >= 0),
  status text DEFAULT 'active' CHECK (status IN ('active', 'pending', 'sold', 'archived')),
  location jsonb NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS and create policies for deals table
ALTER TABLE deals ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE tablename = 'deals' AND policyname = 'Deals are viewable by everyone'
  ) THEN
    CREATE POLICY "Deals are viewable by everyone" ON deals
      FOR SELECT USING (true);
  END IF;
  
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE tablename = 'deals' AND policyname = 'Users can insert own deals'
  ) THEN
    CREATE POLICY "Users can insert own deals" ON deals
      FOR INSERT WITH CHECK (auth.uid() = user_id);
  END IF;
  
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE tablename = 'deals' AND policyname = 'Users can update own deals'
  ) THEN
    CREATE POLICY "Users can update own deals" ON deals
      FOR UPDATE USING (auth.uid() = user_id);
  END IF;
END $$;

-- Create deal_images table
CREATE TABLE IF NOT EXISTS deal_images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  deal_id uuid REFERENCES deals(id) ON DELETE CASCADE NOT NULL,
  url text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS and create policies for deal_images table
ALTER TABLE deal_images ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE tablename = 'deal_images' AND policyname = 'Deal images are viewable by everyone'
  ) THEN
    CREATE POLICY "Deal images are viewable by everyone" ON deal_images
      FOR SELECT USING (true);
  END IF;
  
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE tablename = 'deal_images' AND policyname = 'Users can insert images for own deals'
  ) THEN
    CREATE POLICY "Users can insert images for own deals" ON deal_images
      FOR INSERT WITH CHECK (
        EXISTS (
          SELECT 1 FROM deals
          WHERE id = deal_images.deal_id
          AND user_id = auth.uid()
        )
      );
  END IF;
END $$;

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger for deals table
DROP TRIGGER IF EXISTS update_deals_updated_at ON deals;
CREATE TRIGGER update_deals_updated_at
  BEFORE UPDATE ON deals
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();