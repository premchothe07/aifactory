-- Function for vector similarity search
create or replace function match_file_chunks(
  query_embedding vector(1536),
  match_threshold float,
  match_count int,
  ai_id_filter uuid
)
returns table (
  id uuid,
  ai_id uuid,
  file_id uuid,
  chunk_text text,
  similarity float
)
language sql stable
as $$
  select
    file_embeddings.id,
    file_embeddings.ai_id,
    file_embeddings.file_id,
    file_embeddings.chunk_text,
    1 - (file_embeddings.embedding <=> query_embedding) as similarity
  from file_embeddings
  where file_embeddings.ai_id = ai_id_filter
    and 1 - (file_embeddings.embedding <=> query_embedding) > match_threshold
  order by file_embeddings.embedding <=> query_embedding
  limit match_count;
$$;
