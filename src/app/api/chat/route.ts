import { NextRequest, NextResponse } from 'next/server';
import { nanoid } from 'nanoid';
import { getRAGContext } from '@/lib/mem0';
import { routeToAgent, runMultiAgentPipeline } from '@/lib/agents';
import { saveChatMessage, getChatHistory } from '@/lib/supabase';

export async function POST(request: NextRequest) {
  try {
    const { message, sessionId, agents = ['hermes'] } = await request.json();

    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }

    // Get RAG context for smarter responses
    const ragContext = await getRAGContext(message);

    // Build system prompt with RAG context
    const systemPrompt = `You are an AI assistant on Pixel Hub — Josh King Madrid's AI agent platform.
    
${ragContext}

Guidelines:
- Be helpful, concise, and action-oriented
- Use tools when needed (Supabase for data, Mem0 for memory)
- When uncertain, say so honestly
- Focus on delivering results, not just information`;

    // Try actual AI call
    let response = '';
    const AI_API_KEY = process.env.OPENAI_API_KEY;

    if (AI_API_KEY) {
      try {
        const aiResponse = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${AI_API_KEY}`,
          },
          body: JSON.stringify({
            model: 'gpt-4o-mini',
            messages: [
              { role: 'system', content: systemPrompt },
              { role: 'user', content: message },
            ],
            max_tokens: 1500,
            temperature: 0.7,
          }),
        });

        const data = await aiResponse.json();
        response = data.choices?.[0]?.message?.content || response;
      } catch (err) {
        console.error('AI call failed:', err);
      }
    }

    // Fallback response if no API key or call failed
    if (!response) {
      response = `I'm your Pixel Hub assistant. You said: "${message.slice(0, 100)}..."

I can help you with:
• Chat — conversation with AI personas
• Pixel — visual HTML/CSS building
• Funnel — AI-powered landing page builder
• Agents — Reddit, Frontend, Whimsy, Reality, Hermes, Pixel

What would you like to do?`;
    }

    // Save message to chat history
    if (sessionId) {
      await saveChatMessage({
        session_id: sessionId,
        role: 'user',
        content: message,
        metadata: {},
      }).catch(console.error);

      await saveChatMessage({
        session_id: sessionId,
        role: 'assistant',
        content: response,
        metadata: { agentType: agents[0] },
      }).catch(console.error);
    }

    return NextResponse.json({
      response,
      sessionId: sessionId || nanoid(),
      agentType: agents[0],
    });

  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const sessionId = searchParams.get('sessionId');

  if (!sessionId) {
    return NextResponse.json({ error: 'Session ID required' }, { status: 400 });
  }

  try {
    const history = await getChatHistory(sessionId);
    return NextResponse.json({ history });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to load history' }, { status: 500 });
  }
}