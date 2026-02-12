-- Update ai_configs table to add missing fields and fix data types
-- Add system_prompt and temperature fields
ALTER TABLE ai_configs 
ADD COLUMN IF NOT EXISTS system_prompt TEXT,
ADD COLUMN IF NOT EXISTS temperature NUMERIC DEFAULT 0.7,
ADD COLUMN IF NOT EXISTS name TEXT;

-- Update name field to use ai_name if name is null
UPDATE ai_configs SET name = ai_name WHERE name IS NULL;

-- Convert allowed_topics and denied_topics to arrays if they're not already
-- First, check if columns exist and are text type
DO $$
BEGIN
    -- Check if allowed_topics needs conversion
    IF EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'ai_configs' 
        AND column_name = 'allowed_topics' 
        AND data_type = 'text'
    ) THEN
        -- Create new array column
        ALTER TABLE ai_configs ADD COLUMN allowed_topics_array TEXT[];
        
        -- Convert comma-separated text to array
        UPDATE ai_configs 
        SET allowed_topics_array = string_to_array(allowed_topics, ',')
        WHERE allowed_topics IS NOT NULL AND allowed_topics != '';
        
        -- Drop old column and rename new one
        ALTER TABLE ai_configs DROP COLUMN allowed_topics;
        ALTER TABLE ai_configs RENAME COLUMN allowed_topics_array TO allowed_topics;
    END IF;

    -- Check if denied_topics needs conversion
    IF EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'ai_configs' 
        AND column_name = 'denied_topics' 
        AND data_type = 'text'
    ) THEN
        -- Create new array column
        ALTER TABLE ai_configs ADD COLUMN denied_topics_array TEXT[];
        
        -- Convert comma-separated text to array
        UPDATE ai_configs 
        SET denied_topics_array = string_to_array(denied_topics, ',')
        WHERE denied_topics IS NOT NULL AND denied_topics != '';
        
        -- Drop old column and rename new one
        ALTER TABLE ai_configs DROP COLUMN denied_topics;
        ALTER TABLE ai_configs RENAME COLUMN denied_topics_array TO denied_topics;
    END IF;
END $$;

-- Ensure allowed_topics and denied_topics columns exist as arrays
ALTER TABLE ai_configs 
ADD COLUMN IF NOT EXISTS allowed_topics TEXT[] DEFAULT '{}',
ADD COLUMN IF NOT EXISTS denied_topics TEXT[] DEFAULT '{}';

-- Update file_embeddings table for Gemini embeddings (768 dimensions)
-- Check if table exists and needs updating
DO $$
BEGIN
    IF EXISTS (
        SELECT 1 FROM information_schema.tables 
        WHERE table_name = 'file_embeddings'
    ) THEN
        -- Drop existing embedding column if it exists with wrong dimensions
        ALTER TABLE file_embeddings DROP COLUMN IF EXISTS embedding;
        
        -- Add new embedding column with correct dimensions for Gemini
        ALTER TABLE file_embeddings ADD COLUMN embedding vector(768);
        
        -- Add index for faster similarity search
        CREATE INDEX IF NOT EXISTS file_embeddings_ai_id_idx ON file_embeddings(ai_id);
        CREATE INDEX IF NOT EXISTS file_embeddings_embedding_idx ON file_embeddings 
        USING ivfflat (embedding vector_cosine_ops);
    ELSE
        -- Create file_embeddings table if it doesn't exist
        CREATE TABLE file_embeddings (
            id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
            ai_id UUID REFERENCES ai_configs(id) ON DELETE CASCADE NOT NULL,
            file_id UUID NOT NULL,
            chunk_text TEXT NOT NULL,
            chunk_index INTEGER NOT NULL,
            embedding vector(768),
            created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
        );
        
        -- Add indexes
        CREATE INDEX file_embeddings_ai_id_idx ON file_embeddings(ai_id);
        CREATE INDEX file_embeddings_embedding_idx ON file_embeddings 
        USING ivfflat (embedding vector_cosine_ops);
    END IF;
END $$;

-- Update match_file_chunks function for 768-dimensional vectors
CREATE OR REPLACE FUNCTION match_file_chunks(
    query_embedding vector(768),
    match_threshold float,
    match_count int,
    ai_id_filter uuid
)
RETURNS TABLE (
    id uuid,
    ai_id uuid,
    file_id uuid,
    chunk_text text,
    similarity float
)
LANGUAGE sql STABLE
AS $$
    SELECT
        file_embeddings.id,
        file_embeddings.ai_id,
        file_embeddings.file_id,
        file_embeddings.chunk_text,
        1 - (file_embeddings.embedding <=> query_embedding) as similarity
    FROM file_embeddings
    WHERE file_embeddings.ai_id = ai_id_filter
        AND 1 - (file_embeddings.embedding <=> query_embedding) > match_threshold
    ORDER BY file_embeddings.embedding <=> query_embedding
    LIMIT match_count;
$$;
