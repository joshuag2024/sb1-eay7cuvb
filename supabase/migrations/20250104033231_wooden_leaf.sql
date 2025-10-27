/*
  # Add indexes for deal_images table

  1. New Indexes
    - Index on deal_id for foreign key optimization
    - Index on created_at for chronological queries
    - Composite index on (deal_id, created_at) for ordered image retrieval

  2. Benefits
    - Improves foreign key constraint performance
    - Optimizes image retrieval by deal
    - Enhances query performance for ordered image listings
*/

-- Add index for deal_images_deal_id_fkey foreign key
CREATE INDEX IF NOT EXISTS idx_deal_images_deal_id ON deal_images(deal_id);

-- Add index for timestamp-based queries
CREATE INDEX IF NOT EXISTS idx_deal_images_created_at ON deal_images(created_at);

-- Add composite index for ordered image retrieval
CREATE INDEX IF NOT EXISTS idx_deal_images_deal_order ON deal_images(deal_id, created_at);