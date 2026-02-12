import { createClient } from '@/lib/supabase/server';
import { generateEmbedding } from './gemini';

export interface FileChunk {
    text: string;
    index: number;
}

export async function chunkText(text: string, chunkSize: number = 1000): Promise<FileChunk[]> {
    const chunks: FileChunk[] = [];
    const sentences = text.match(/[^.!?]+[.!?]+/g) || [text];

    let currentChunk = '';
    let chunkIndex = 0;

    for (const sentence of sentences) {
        if ((currentChunk + sentence).length > chunkSize && currentChunk.length > 0) {
            chunks.push({ text: currentChunk.trim(), index: chunkIndex++ });
            currentChunk = sentence;
        } else {
            currentChunk += sentence;
        }
    }

    if (currentChunk.trim().length > 0) {
        chunks.push({ text: currentChunk.trim(), index: chunkIndex });
    }

    return chunks;
}

export async function storeEmbeddings(
    aiId: string,
    fileId: string,
    chunks: FileChunk[]
): Promise<boolean> {
    const supabase = await createClient();

    try {
        const embeddings = await Promise.all(
            chunks.map(async (chunk) => {
                const embedding = await generateEmbedding(chunk.text);
                if (!embedding) throw new Error('Failed to generate embedding');

                return {
                    ai_id: aiId,
                    file_id: fileId,
                    chunk_text: chunk.text,
                    chunk_index: chunk.index,
                    embedding: JSON.stringify(embedding),
                };
            })
        );

        const { error } = await supabase.from('file_embeddings').insert(embeddings);

        if (error) {
            console.error('Error storing embeddings:', error);
            return false;
        }

        return true;
    } catch (error: any) {
        console.error('Error in storeEmbeddings:', error.message);
        return false;
    }
}

export async function searchSimilarChunks(
    aiId: string,
    query: string,
    limit: number = 3
): Promise<string[]> {
    const supabase = await createClient();
    const queryEmbedding = await generateEmbedding(query);

    if (!queryEmbedding) {
        console.warn('Could not generate query embedding');
        return [];
    }

    try {
        // Use pgvector similarity search
        const { data, error } = await supabase.rpc('match_file_chunks', {
            query_embedding: JSON.stringify(queryEmbedding),
            match_threshold: 0.7,
            match_count: limit,
            ai_id_filter: aiId,
        });

        if (error) {
            console.error('Error searching embeddings:', error);
            return [];
        }

        return data?.map((row: any) => row.chunk_text) || [];
    } catch (error: any) {
        console.error('Error in searchSimilarChunks:', error.message);
        return [];
    }
}
