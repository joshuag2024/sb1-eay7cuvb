-- Drop duplicate index
DROP INDEX IF EXISTS idx_conversations_participants;

-- Keep idx_conversations_users as the primary index for participant queries
COMMENT ON INDEX idx_conversations_users IS 'Primary index for conversation participant queries';

-- Add additional optimized indexes for common query patterns
CREATE INDEX IF NOT EXISTS idx_conversations_latest ON conversations(updated_at DESC);

-- Create separate indexes for unread message filtering
CREATE INDEX IF NOT EXISTS idx_messages_unread ON messages(conversation_id) WHERE NOT read;
CREATE INDEX IF NOT EXISTS idx_conversations_with_unread ON conversations(id, updated_at)
INCLUDE (user1_id, user2_id);

-- Add index for timestamp-based queries
CREATE INDEX IF NOT EXISTS idx_conversations_user1_updated 
ON conversations(user1_id, updated_at DESC);

CREATE INDEX IF NOT EXISTS idx_conversations_user2_updated 
ON conversations(user2_id, updated_at DESC);

-- Analyze tables to update statistics
ANALYZE conversations;
ANALYZE messages;