import OpenAI from 'openai';

const openai = process.env.OPENAI_API_KEY
    ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
    : null;

export async function generateChatCompletion(
    messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }>,
    temperature: number = 0.7
): Promise<string | null> {
    if (!openai) {
        console.warn('OpenAI API key not configured');
        return null;
    }

    try {
        const completion = await openai.chat.completions.create({
            model: 'gpt-4-turbo-preview',
            messages,
            temperature,
            max_tokens: 2000,
        });

        return completion.choices[0]?.message?.content || null;
    } catch (error: any) {
        console.error('OpenAI error:', error.message);
        return null;
    }
}

export async function generateEmbedding(text: string): Promise<number[] | null> {
    if (!openai) {
        console.warn('OpenAI API key not configured');
        return null;
    }

    try {
        const response = await openai.embeddings.create({
            model: 'text-embedding-ada-002',
            input: text,
        });

        return response.data[0].embedding;
    } catch (error: any) {
        console.error('OpenAI embedding error:', error.message);
        return null;
    }
}

export const isOpenAIAvailable = !!openai;
