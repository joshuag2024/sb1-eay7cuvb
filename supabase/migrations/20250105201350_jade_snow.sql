-- Create connections table
CREATE TABLE IF NOT EXISTS connections (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  connected_user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'declined')),
  last_interaction_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(user_id, connected_user_id)
);

-- Enable RLS
ALTER TABLE connections ENABLE ROW LEVEL SECURITY;

-- Create RLS policies
CREATE POLICY "Users can view their own connections"
ON connections FOR SELECT
TO authenticated
USING (
  auth.uid() = user_id OR 
  auth.uid() = connected_user_id
);

CREATE POLICY "Users can create connections"
ON connections FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own connections"
ON connections FOR UPDATE
TO authenticated
USING (
  auth.uid() = user_id OR 
  auth.uid() = connected_user_id
);

-- Create indexes for performance
CREATE INDEX idx_connections_user_id ON connections(user_id);
CREATE INDEX idx_connections_connected_user_id ON connections(connected_user_id);
CREATE INDEX idx_connections_status ON connections(status);
CREATE INDEX idx_connections_last_interaction ON connections(last_interaction_at DESC);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_connections_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger for updated_at
CREATE TRIGGER update_connections_updated_at
  BEFORE UPDATE ON connections
  FOR EACH ROW
  EXECUTE FUNCTION update_connections_updated_at();

-- Add connection metrics to profiles
ALTER TABLE profiles
ADD COLUMN IF NOT EXISTS total_connections integer DEFAULT 0,
ADD COLUMN IF NOT EXISTS connection_acceptance_rate integer DEFAULT 0;

-- Create function to update connection metrics
CREATE OR REPLACE FUNCTION update_connection_metrics()
RETURNS TRIGGER AS $$
BEGIN
  -- Update total connections for both users
  IF (TG_OP = 'INSERT' AND NEW.status = 'accepted') OR
     (TG_OP = 'UPDATE' AND OLD.status != 'accepted' AND NEW.status = 'accepted') THEN
    UPDATE profiles 
    SET total_connections = total_connections + 1
    WHERE id IN (NEW.user_id, NEW.connected_user_id);
  END IF;

  -- Update acceptance rate for initiating user
  IF TG_OP = 'UPDATE' AND OLD.status = 'pending' THEN
    WITH stats AS (
      SELECT 
        COUNT(*) FILTER (WHERE status = 'accepted') AS accepted,
        COUNT(*) AS total
      FROM connections 
      WHERE user_id = NEW.user_id
    )
    UPDATE profiles
    SET connection_acceptance_rate = 
      CASE 
        WHEN stats.total > 0 
        THEN (stats.accepted::float / stats.total * 100)::integer
        ELSE 0
      END
    FROM stats
    WHERE id = NEW.user_id;
  END IF;

  RETURN NULL;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for connection metrics
CREATE TRIGGER update_connection_metrics_trigger
  AFTER INSERT OR UPDATE ON connections
  FOR EACH ROW
  EXECUTE FUNCTION update_connection_metrics();