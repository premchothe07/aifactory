import { GoogleGenerativeAI } from '@google/generative-ai';

// Use GEMINI_API_KEY as specified in requirements
const genAI = process.env.GEMINI_API_KEY
    ? new GoogleGenerativeAI(process.env.GEMINI_API_KEY)
    : null;

export async function generateChatCompletion(
    messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }>
): Promise<string | null> {
    if (!genAI) {
        console.warn('Gemini API key not configured');
        return null;
    }

    try {
        // Use gemini-1.5-flash for faster responses
        const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

        // Convert messages to Gemini format
        const systemPrompt = messages.find(m => m.role === 'system')?.content || '';
        const conversationHistory = messages
            .filter(m => m.role !== 'system')
            .map(m => ({
                role: m.role === 'user' ? 'user' : 'model',
                parts: [{ text: m.content }],
            }));

        const chat = model.startChat({
            history: conversationHistory.slice(0, -1),
            generationConfig: {
                temperature: 0.7,
                maxOutputTokens: 2000,
            },
        });

        const lastMessage = conversationHistory[conversationHistory.length - 1];
        const prompt = systemPrompt
            ? `${systemPrompt}\n\n${lastMessage.parts[0].text}`
            : lastMessage.parts[0].text;

        const result = await chat.sendMessage(prompt);
        const response = await result.response;
        return response.text();
    } catch (error: any) {
        console.error('Gemini chat error:', error.message);
        return null;
    }
}

/**
 * Generate embeddings using Gemini's text-embedding-004 model
 * Returns 768-dimensional vector
 */
export async function generateEmbedding(text: string): Promise<number[] | null> {
    if (!genAI) {
        console.warn('Gemini API key not configured');
        return null;
    }

    try {
        const model = genAI.getGenerativeModel({ model: 'text-embedding-004' });
        const result = await model.embedContent(text);
        return result.embedding.values;
    } catch (error: any) {
        console.error('Gemini embedding error:', error.message);
        return null;
    }
}

export const isGeminiAvailable = !!genAI;
