import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { chunkText, storeEmbeddings } from '@/lib/ai/embeddings';

async function extractTextFromFile(
    fileBuffer: Buffer,
    mimeType: string
): Promise<string> {
    try {
        // Currently only supporting text files
        // PDF and DOCX support can be added later with compatible libraries
        if (mimeType.startsWith('text/')) {
            return fileBuffer.toString('utf-8');
        }

        throw new Error('Unsupported file type. Please upload .txt files for now.');
    } catch (error: any) {
        console.error('Text extraction error:', error);
        throw new Error(`Failed to extract text: ${error.message}`);
    }
}

export async function POST(request: NextRequest) {
    try {
        const supabase = await createClient();

        // Check authentication
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const body = await request.json();
        const { aiId, fileId, filePath } = body;

        if (!aiId || !fileId || !filePath) {
            return NextResponse.json(
                { error: 'Missing required fields: aiId, fileId, or filePath' },
                { status: 400 }
            );
        }

        // Verify ownership
        const { data: aiConfig } = await supabase
            .from('ai_configs')
            .select('id')
            .eq('id', aiId)
            .eq('user_id', user.id)
            .single();

        if (!aiConfig) {
            return NextResponse.json(
                { error: 'AI not found or unauthorized' },
                { status: 403 }
            );
        }

        // Download file from Supabase Storage
        const { data: fileData, error: downloadError } = await supabase.storage
            .from('ai-files')
            .download(filePath);

        if (downloadError || !fileData) {
            console.error('File download error:', downloadError);
            return NextResponse.json(
                { error: 'File not found or could not be downloaded' },
                { status: 404 }
            );
        }

        // Get file metadata
        const { data: fileMetadata } = await supabase
            .from('ai_files')
            .select('file_type')
            .eq('id', fileId)
            .single();

        // Extract text
        const buffer = Buffer.from(await fileData.arrayBuffer());
        const text = await extractTextFromFile(
            buffer,
            fileMetadata?.file_type || 'text/plain'
        );

        if (!text || text.trim().length === 0) {
            return NextResponse.json(
                { error: 'No text content found in file' },
                { status: 400 }
            );
        }

        // Chunk text
        const chunks = await chunkText(text);

        if (chunks.length === 0) {
            return NextResponse.json(
                { error: 'Failed to chunk text content' },
                { status: 500 }
            );
        }

        // Generate and store embeddings using Gemini
        const success = await storeEmbeddings(aiId, fileId, chunks);

        if (!success) {
            return NextResponse.json(
                { error: 'Failed to generate or store embeddings. Please ensure GEMINI_API_KEY is configured.' },
                { status: 500 }
            );
        }

        return NextResponse.json({
            success: true,
            chunksProcessed: chunks.length,
            message: `Successfully processed ${chunks.length} chunks`,
        });
    } catch (error: any) {
        console.error('Embeddings API error:', error);
        return NextResponse.json(
            { error: error.message || 'Internal server error' },
            { status: 500 }
        );
    }
}
