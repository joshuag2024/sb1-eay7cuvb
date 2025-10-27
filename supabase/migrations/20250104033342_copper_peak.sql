/*
  # Optimize RLS policies for deals table

  1. Changes
    - Replace auth.uid() with (SELECT auth.uid()) in RLS policies
    - Add indexes for common query patterns
    - Optimize policy performance

  2. Benefits
    - Reduces unnecessary re-evaluation of auth functions
    - Improves query performance at scale
    - Maintains security while enhancing efficiency
*/

-- Drop existing policies
DROP POLICY IF EXISTS "Users can insert own deals" ON deals;
DROP POLICY IF EXISTS "Users can update own deals" ON deals;

-- Recreate policies with optimized auth function calls
CREATE POLICY "Users can insert own deals" ON deals
  FOR INSERT 
  WITH CHECK (user_id = (SELECT auth.uid()));

CREATE POLICY "Users can update own deals" ON deals
  FOR UPDATE 
  USING (user_id = (SELECT auth.uid()));

-- Add indexes to optimize policy evaluation
CREATE INDEX IF NOT EXISTS idx_deals_user_id ON deals(user_id);
CREATE INDEX IF NOT EXISTS idx_deals_status ON deals(status);
CREATE INDEX IF NOT EXISTS idx_deals_created_at ON deals(created_at DESC);

-- Add composite indexes for common query patterns
CREATE INDEX IF NOT EXISTS idx_deals_user_status ON deals(user_id, status);
CREATE INDEX IF NOT EXISTS idx_deals_status_created ON deals(status, created_at DESC);