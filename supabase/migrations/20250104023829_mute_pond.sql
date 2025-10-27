/*
  # Complete Schema Setup for KingdomTap

  1. Tables
    - users (core user data)
    - profiles (extended user info)
    - deals (property listings)
    - deal_images (property photos)
    - matches (user connections)
    - match_preferences (matching criteria)
    - conversations (chat threads)
    - messages (chat content)

  2. Features
    - RLS enabled on all tables
    - Automatic timestamps
    - Cascading deletes
    - Data validation
*/

-- Create tables with IF NOT EXISTS
CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT auth.uid(),
  email text UNIQUE NOT NULL,
  name text,
  role text CHECK (role IN ('investor', 'lender', 'broker', 'wholesaler')),
  avatar_url text,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  experience text,
  location jsonb,
  verified boolean DEFAULT false,
  linkedin_verified boolean DEFAULT false,
  license_number text,
  level integer DEFAULT 1,
  points integer DEFAULT 0,
  response_rate integer DEFAULT 100,
  deals_count integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS deals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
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

CREATE TABLE IF NOT EXISTS deal_images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  deal_id uuid REFERENCES deals(id) ON DELETE CASCADE NOT NULL,
  url text NOT NULL,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS matches (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  matched_user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'rejected')),
  compatibility_score integer,
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, matched_user_id)
);

CREATE TABLE IF NOT EXISTS match_preferences (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  deal_size_min numeric DEFAULT 0,
  deal_size_max numeric DEFAULT 1000000,
  property_types text[] DEFAULT '{}',
  location_radius integer DEFAULT 50,
  min_response_rate integer DEFAULT 70,
  investment_goals text[] DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS conversations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user1_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  user2_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(user1_id, user2_id)
);

CREATE TABLE IF NOT EXISTS messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id uuid REFERENCES conversations(id) ON DELETE CASCADE,
  sender_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  content text NOT NULL,
  read boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS on all tables
DO $$ BEGIN
  EXECUTE 'ALTER TABLE users ENABLE ROW LEVEL SECURITY';
  EXECUTE 'ALTER TABLE profiles ENABLE ROW LEVEL SECURITY';
  EXECUTE 'ALTER TABLE deals ENABLE ROW LEVEL SECURITY';
  EXECUTE 'ALTER TABLE deal_images ENABLE ROW LEVEL SECURITY';
  EXECUTE 'ALTER TABLE matches ENABLE ROW LEVEL SECURITY';
  EXECUTE 'ALTER TABLE match_preferences ENABLE ROW LEVEL SECURITY';
  EXECUTE 'ALTER TABLE conversations ENABLE ROW LEVEL SECURITY';
  EXECUTE 'ALTER TABLE messages ENABLE ROW LEVEL SECURITY';
END $$;

-- Create policies with IF NOT EXISTS checks
DO $$ BEGIN
  -- Users policies
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'users' AND policyname = 'Users can read own data') THEN
    CREATE POLICY "Users can read own data" ON users FOR SELECT USING (auth.uid() = id);
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'users' AND policyname = 'Users can update own data') THEN
    CREATE POLICY "Users can update own data" ON users FOR UPDATE USING (auth.uid() = id);
  END IF;

  -- Profiles policies
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'profiles' AND policyname = 'Public profiles are viewable by everyone') THEN
    CREATE POLICY "Public profiles are viewable by everyone" ON profiles FOR SELECT USING (true);
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'profiles' AND policyname = 'Users can update own profile') THEN
    CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);
  END IF;

  -- Deals policies
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'deals' AND policyname = 'Deals are viewable by everyone') THEN
    CREATE POLICY "Deals are viewable by everyone" ON deals FOR SELECT USING (true);
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'deals' AND policyname = 'Users can insert own deals') THEN
    CREATE POLICY "Users can insert own deals" ON deals FOR INSERT WITH CHECK (auth.uid() = user_id);
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'deals' AND policyname = 'Users can update own deals') THEN
    CREATE POLICY "Users can update own deals" ON deals FOR UPDATE USING (auth.uid() = user_id);
  END IF;

  -- Deal images policies
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'deal_images' AND policyname = 'Deal images are viewable by everyone') THEN
    CREATE POLICY "Deal images are viewable by everyone" ON deal_images FOR SELECT USING (true);
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'deal_images' AND policyname = 'Users can insert images for own deals') THEN
    CREATE POLICY "Users can insert images for own deals" ON deal_images
      FOR INSERT WITH CHECK (EXISTS (SELECT 1 FROM deals WHERE id = deal_images.deal_id AND user_id = auth.uid()));
  END IF;

  -- Matches policies
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'matches' AND policyname = 'Users can view own matches') THEN
    CREATE POLICY "Users can view own matches" ON matches
      FOR SELECT USING (auth.uid() = user_id OR auth.uid() = matched_user_id);
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'matches' AND policyname = 'Users can create matches') THEN
    CREATE POLICY "Users can create matches" ON matches FOR INSERT WITH CHECK (auth.uid() = user_id);
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'matches' AND policyname = 'Users can update own matches') THEN
    CREATE POLICY "Users can update own matches" ON matches
      FOR UPDATE USING (auth.uid() = user_id OR auth.uid() = matched_user_id);
  END IF;

  -- Match preferences policies
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'match_preferences' AND policyname = 'Users can view own preferences') THEN
    CREATE POLICY "Users can view own preferences" ON match_preferences FOR SELECT USING (auth.uid() = user_id);
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'match_preferences' AND policyname = 'Users can update own preferences') THEN
    CREATE POLICY "Users can update own preferences" ON match_preferences FOR UPDATE USING (auth.uid() = user_id);
  END IF;

  -- Conversations policies
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'conversations' AND policyname = 'Users can view own conversations') THEN
    CREATE POLICY "Users can view own conversations" ON conversations
      FOR SELECT USING (auth.uid() = user1_id OR auth.uid() = user2_id);
  END IF;

  -- Messages policies
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'messages' AND policyname = 'Users can view conversation messages') THEN
    CREATE POLICY "Users can view conversation messages" ON messages
      FOR SELECT USING (EXISTS (
        SELECT 1 FROM conversations c
        WHERE c.id = messages.conversation_id
        AND (c.user1_id = auth.uid() OR c.user2_id = auth.uid())
      ));
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'messages' AND policyname = 'Users can send messages') THEN
    CREATE POLICY "Users can send messages" ON messages
      FOR INSERT WITH CHECK (
        auth.uid() = sender_id AND
        EXISTS (
          SELECT 1 FROM conversations c
          WHERE c.id = conversation_id
          AND (c.user1_id = auth.uid() OR c.user2_id = auth.uid())
        )
      );
  END IF;
END $$;

-- Create or replace function for updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Drop existing triggers if they exist
DROP TRIGGER IF EXISTS update_deals_updated_at ON deals;
DROP TRIGGER IF EXISTS update_profiles_updated_at ON profiles;
DROP TRIGGER IF EXISTS update_match_preferences_updated_at ON match_preferences;
DROP TRIGGER IF EXISTS update_conversations_updated_at ON conversations;

-- Create triggers
CREATE TRIGGER update_deals_updated_at
  BEFORE UPDATE ON deals
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_match_preferences_updated_at
  BEFORE UPDATE ON match_preferences
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_conversations_updated_at
  BEFORE UPDATE ON conversations
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();