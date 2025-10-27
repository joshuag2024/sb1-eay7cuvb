-- Add index for conversations_user2_id_fkey foreign key
CREATE INDEX IF NOT EXISTS idx_conversations_user2_id ON conversations(user2_id);

-- Add index for user1_id as well since it's commonly queried
CREATE INDEX IF NOT EXISTS idx_conversations_user1_id ON conversations(user1_id);

-- Add composite index for both users to optimize conversation lookups
CREATE INDEX IF NOT EXISTS idx_conversations_users ON conversations(user1_id, user2_id);