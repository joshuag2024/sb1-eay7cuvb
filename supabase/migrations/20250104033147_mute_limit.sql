/*
  # Add indexes for deal_engagement table

  1. New Indexes
    - Index on user_id for foreign key optimization
    - Index on deal_id for foreign key optimization
    - Composite index on (deal_id, user_id, type) for unique constraint optimization
    - Composite index on (user_id, type) for user engagement queries

  2. Benefits
    - Improves foreign key constraint performance
    - Optimizes engagement lookups by user
    - Speeds up unique constraint checks
    - Enhances query performance for engagement analytics
*/

-- Add index for deal_engagement_user_id_fkey foreign key
CREATE INDEX IF NOT EXISTS idx_deal_engagement_user_id ON deal_engagement(user_id);

-- Add index for deal_id since it's frequently queried
CREATE INDEX IF NOT EXISTS idx_deal_engagement_deal_id ON deal_engagement(deal_id);

-- Add composite index for unique constraint optimization
CREATE INDEX IF NOT EXISTS idx_deal_engagement_unique ON deal_engagement(deal_id, user_id, type);

-- Add index for querying user engagement by type
CREATE INDEX IF NOT EXISTS idx_deal_engagement_user_type ON deal_engagement(user_id, type);