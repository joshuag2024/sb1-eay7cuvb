-- Create materialized view for deal statistics
CREATE MATERIALIZED VIEW IF NOT EXISTS deal_stats AS
SELECT 
  d.user_id,
  COUNT(*) as total_deals,
  AVG(d.price) as avg_price,
  AVG(d.roi) as avg_roi,
  COUNT(DISTINCT d.property_type) as property_types_count
FROM deals d
WHERE d.status = 'active'
GROUP BY d.user_id;

-- Create index on materialized view
CREATE UNIQUE INDEX IF NOT EXISTS deal_stats_user_id ON deal_stats(user_id);

-- Create function to refresh materialized view
CREATE OR REPLACE FUNCTION refresh_deal_stats()
RETURNS trigger AS $$
BEGIN
  REFRESH MATERIALIZED VIEW CONCURRENTLY deal_stats;
  RETURN NULL;
END;
$$ LANGUAGE plpgsql;

-- Create trigger to refresh stats
CREATE TRIGGER refresh_deal_stats_trigger
AFTER INSERT OR UPDATE OR DELETE ON deals
FOR EACH STATEMENT
EXECUTE FUNCTION refresh_deal_stats();

-- Create function for efficient user search
CREATE OR REPLACE FUNCTION search_users(search_query text)
RETURNS TABLE (
  id uuid,
  name text,
  role text,
  similarity real
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    p.id,
    p.name,
    p.role,
    similarity(p.name, search_query) as similarity
  FROM profiles p
  WHERE 
    p.name % search_query 
    OR p.name ILIKE '%' || search_query || '%'
  ORDER BY similarity DESC
  LIMIT 20;
END;
$$ LANGUAGE plpgsql;

-- Create function for efficient deal search
CREATE OR REPLACE FUNCTION search_deals(
  min_price numeric DEFAULT NULL,
  max_price numeric DEFAULT NULL,
  property_types text[] DEFAULT NULL,
  min_roi numeric DEFAULT NULL
)
RETURNS TABLE (
  id uuid,
  title text,
  price numeric,
  roi numeric,
  property_type text,
  created_at timestamptz
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    d.id,
    d.title,
    d.price,
    d.roi,
    d.property_type,
    d.created_at
  FROM deals d
  WHERE 
    d.status = 'active'
    AND (min_price IS NULL OR d.price >= min_price)
    AND (max_price IS NULL OR d.price <= max_price)
    AND (property_types IS NULL OR d.property_type = ANY(property_types))
    AND (min_roi IS NULL OR d.roi >= min_roi)
  ORDER BY d.created_at DESC
  LIMIT 50;
END;
$$ LANGUAGE plpgsql;