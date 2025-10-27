/*
  # Initial Schema Setup

  1. Tables
    - users
      - id (uuid, primary key)
      - email (text, unique)
      - name (text)
      - role (text)
      - avatar_url (text)
      - created_at (timestamp)
      
    - deals
      - id (uuid, primary key)
      - user_id (uuid, foreign key)
      - title (text)
      - description (text)
      - price (numeric)
      - property_type (text)
      - roi (numeric)
      - status (text)
      - created_at (timestamp)
      - updated_at (timestamp)

    - deal_images
      - id (uuid, primary key)
      - deal_id (uuid, foreign key)
      - url (text)
      - created_at (timestamp)

  2. Security
    - Enable RLS on all tables
    - Add policies for authenticated users
*/

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT auth.uid(),
  email text UNIQUE NOT NULL,
  name text,
  role text,
  avatar_url text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own data"
  ON users
  FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own data"
  ON users
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = id);

-- Deals table
CREATE TABLE IF NOT EXISTS deals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id) NOT NULL,
  title text NOT NULL,
  description text,
  price numeric NOT NULL,
  property_type text NOT NULL,
  roi numeric NOT NULL,
  status text DEFAULT 'active',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE deals ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Deals are viewable by everyone"
  ON deals
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can insert own deals"
  ON deals
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own deals"
  ON deals
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id);

-- Deal Images table
CREATE TABLE IF NOT EXISTS deal_images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  deal_id uuid REFERENCES deals(id) ON DELETE CASCADE NOT NULL,
  url text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE deal_images ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Deal images are viewable by everyone"
  ON deal_images
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can insert images for own deals"
  ON deal_images
  FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM deals
      WHERE id = deal_images.deal_id
      AND user_id = auth.uid()
    )
  );