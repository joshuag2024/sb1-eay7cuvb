-- Drop the materialized view and related objects
DROP MATERIALIZED VIEW IF EXISTS deal_stats;
DROP TRIGGER IF EXISTS refresh_deal_stats_trigger ON deals;
DROP FUNCTION IF EXISTS refresh_deal_stats();

-- Create a regular view instead
CREATE OR REPLACE VIEW deal_stats AS
SELECT 
  d.user_id,
  COUNT(*) as total_deals,
  AVG(d.price) as avg_price,
  AVG(d.roi) as avg_roi,
  COUNT(DISTINCT d.property_type) as property_types_count
FROM deals d
WHERE d.status = 'active'
GROUP BY d.user_id;

-- Grant proper permissions
GRANT SELECT ON deal_stats TO authenticated;

-- Ensure RLS is enabled
ALTER TABLE deals ENABLE ROW LEVEL SECURITY;
ALTER TABLE deal_images ENABLE ROW LEVEL SECURITY;

-- Update RLS policies for deals
DROP POLICY IF EXISTS "Deals are viewable by everyone" ON deals;
DROP POLICY IF EXISTS "Users can insert own deals" ON deals;
DROP POLICY IF EXISTS "Users can update own deals" ON deals;

CREATE POLICY "Authenticated users can view deals"
ON deals FOR SELECT
TO authenticated
USING (true);

CREATE POLICY "Users can insert own deals"
ON deals FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own deals"
ON deals FOR UPDATE
TO authenticated
USING (auth.uid() = user_id);

-- Update RLS policies for deal images
DROP POLICY IF EXISTS "Deal images are viewable by everyone" ON deal_images;
DROP POLICY IF EXISTS "Users can insert images for own deals" ON deal_images;

CREATE POLICY "Authenticated users can view deal images"
ON deal_images FOR SELECT
TO authenticated
USING (true);

CREATE POLICY "Users can insert images for own deals"
ON deal_images FOR INSERT
TO authenticated
WITH CHECK (
  EXISTS (
    SELECT 1 FROM deals
    WHERE id = deal_images.deal_id
    AND user_id = auth.uid()
  )
);

-- Create storage bucket for deal images if it doesn't exist
INSERT INTO storage.buckets (id, name, public)
VALUES ('deal-images', 'deal-images', true)
ON CONFLICT DO NOTHING;

-- Enable RLS on storage.objects
ALTER TABLE storage.objects ENABLE ROW LEVEL SECURITY;

-- Create storage policies
CREATE POLICY "Authenticated users can view deal images"
ON storage.objects FOR SELECT
TO authenticated
USING (bucket_id = 'deal-images');

CREATE POLICY "Users can upload deal images"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'deal-images' AND
  (storage.foldername(name))[1] IN (
    SELECT id::text FROM deals WHERE user_id = auth.uid()
  )
);