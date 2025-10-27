-- Add missing indexes for foreign key relationships
CREATE INDEX IF NOT EXISTS idx_deals_user_id ON deals(user_id);
CREATE INDEX IF NOT EXISTS idx_deal_images_deal_id ON deal_images(deal_id);
CREATE INDEX IF NOT EXISTS idx_messages_conversation_id ON messages(conversation_id);
CREATE INDEX IF NOT EXISTS idx_messages_sender_id ON messages(sender_id);

-- Add composite indexes for common query patterns
CREATE INDEX IF NOT EXISTS idx_deals_status_created ON deals(status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_deals_property_type_price ON deals(property_type, price);
CREATE INDEX IF NOT EXISTS idx_deals_location_price ON deals USING gin (location);

-- Add indexes for text search
CREATE INDEX IF NOT EXISTS idx_deals_title_description ON deals USING gin(to_tsvector('english', title || ' ' || description));

-- Add partial indexes for active deals
CREATE INDEX IF NOT EXISTS idx_active_deals ON deals(created_at DESC) WHERE status = 'active';

-- Add indexes for timestamp range queries
CREATE INDEX IF NOT EXISTS idx_messages_created_at ON messages(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_conversations_updated_at ON conversations(updated_at DESC);

-- Add indexes for common joins
CREATE INDEX IF NOT EXISTS idx_profiles_user_role ON profiles(id, role);
CREATE INDEX IF NOT EXISTS idx_matches_users ON matches(user_id, matched_user_id);

-- Add indexes for sorting and filtering
CREATE INDEX IF NOT EXISTS idx_deals_roi_price ON deals(roi DESC, price);
CREATE INDEX IF NOT EXISTS idx_profiles_location ON profiles USING gin(location jsonb_path_ops);

-- Add partial index for unread messages
CREATE INDEX IF NOT EXISTS idx_unread_messages ON messages(conversation_id) WHERE NOT read;

-- Add index for user search
CREATE INDEX IF NOT EXISTS idx_profiles_name_search ON profiles USING gin(to_tsvector('english', name));

-- Optimize RLS policies with indexes
CREATE INDEX IF NOT EXISTS idx_deals_user_status ON deals(user_id, status);
CREATE INDEX IF NOT EXISTS idx_conversations_participants ON conversations(user1_id, user2_id);

-- Add index for metrics queries
CREATE INDEX IF NOT EXISTS idx_deals_metrics ON deals(views, likes, shares);

-- Vacuum analyze to update statistics
ANALYZE deals;
ANALYZE profiles;
ANALYZE messages;
ANALYZE conversations;
ANALYZE matches;