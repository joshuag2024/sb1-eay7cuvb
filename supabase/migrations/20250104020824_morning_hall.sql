/*
  # Integrate Changes Migration

  1. Updates
    - Add investment_goals to profiles table
    - Add tags to deals table
    - Add metrics to deals table
    - Add engagement tracking

  2. Security
    - Enable RLS on all new tables
    - Add policies for CRUD operations
*/

-- Add investment_goals to profiles
ALTER TABLE profiles 
ADD COLUMN IF NOT EXISTS investment_goals text[] DEFAULT '{}';

-- Add tags to deals
ALTER TABLE deals 
ADD COLUMN IF NOT EXISTS tags text[] DEFAULT '{}';

-- Add metrics to deals
ALTER TABLE deals
ADD COLUMN IF NOT EXISTS views integer DEFAULT 0,
ADD COLUMN IF NOT EXISTS likes integer DEFAULT 0,
ADD COLUMN IF NOT EXISTS shares integer DEFAULT 0;

-- Create deal_engagement table
CREATE TABLE IF NOT EXISTS deal_engagement (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  deal_id uuid REFERENCES deals(id) ON DELETE CASCADE,
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  type text CHECK (type IN ('like', 'share', 'view')),
  created_at timestamptz DEFAULT now(),
  UNIQUE(deal_id, user_id, type)
);

-- Enable RLS on deal_engagement
ALTER TABLE deal_engagement ENABLE ROW LEVEL SECURITY;

-- Create policies for deal_engagement
CREATE POLICY "Users can view engagement" ON deal_engagement
  FOR SELECT USING (true);

CREATE POLICY "Users can create engagement" ON deal_engagement
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Create function to update deal metrics
CREATE OR REPLACE FUNCTION update_deal_metrics()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    UPDATE deals
    SET 
      views = CASE WHEN NEW.type = 'view' THEN views + 1 ELSE views END,
      likes = CASE WHEN NEW.type = 'like' THEN likes + 1 ELSE likes END,
      shares = CASE WHEN NEW.type = 'share' THEN shares + 1 ELSE shares END
    WHERE id = NEW.deal_id;
  ELSIF TG_OP = 'DELETE' THEN
    UPDATE deals
    SET 
      views = CASE WHEN OLD.type = 'view' THEN views - 1 ELSE views END,
      likes = CASE WHEN OLD.type = 'like' THEN likes - 1 ELSE likes END,
      shares = CASE WHEN OLD.type = 'share' THEN shares - 1 ELSE shares END
    WHERE id = OLD.deal_id;
  END IF;
  RETURN NULL;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for deal metrics
CREATE TRIGGER update_deal_metrics_trigger
  AFTER INSERT OR DELETE ON deal_engagement
  FOR EACH ROW
  EXECUTE FUNCTION update_deal_metrics();