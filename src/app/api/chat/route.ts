import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { generateResponse } from '@/lib/ai/response-engine';

export async function POST(request: NextRequest) {
    try {
        const supabase = await createClient();

        // Check authentication
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const body = await request.json();
        const { aiId, message, conversationHistory } = body;

        if (!aiId || !message) {
            return NextResponse.json(
                { error: 'Missing required fields' },
                { status: 400 }
            );
        }

        // Fetch AI config
        const { data: aiConfig, error: configError } = await supabase
            .from('ai_configs')
            .select('*')
            .eq('id', aiId)
            .eq('user_id', user.id)
            .single();

        if (configError || !aiConfig) {
            return NextResponse.json(
                { error: 'AI not found or unauthorized' },
                { status: 404 }
            );
        }

        // Generate response
        const result = await generateResponse({
            aiConfig: {
                id: aiConfig.id,
                name: aiConfig.name,
                systemPrompt: aiConfig.system_prompt || '',
                allowedTopics: aiConfig.allowed_topics || [],
                deniedTopics: aiConfig.denied_topics || [],
                temperature: aiConfig.temperature || 0.7,
            },
            userMessage: message,
            conversationHistory: conversationHistory || [],
        });

        // Store message in database
        await supabase.from('messages').insert([
            {
                ai_id: aiId,
                role: 'user',
                content: message,
            },
            {
                ai_id: aiId,
                role: 'assistant',
                content: result.response,
            },
        ]);

        return NextResponse.json({
            response: result.response,
            source: result.source,
        });
    } catch (error: any) {
        console.error('Chat API error:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}
