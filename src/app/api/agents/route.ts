import { NextRequest, NextResponse } from 'next/server';
import { getEnabledAgents, getAgent, runAgent } from '@/lib/agents';
import { getAgentConfigs, saveAgentConfig } from '@/lib/supabase';

export async function GET() {
  try {
    const dbAgents = await getAgentConfigs().catch(() => []);
    const builtInAgents = getEnabledAgents();
    
    return NextResponse.json({
      agents: builtInAgents,
      dbAgents,
    });
  } catch (error) {
    return NextResponse.json({ agents: getEnabledAgents() });
  }
}

export async function POST(request: NextRequest) {
  try {
    const { agentType, input } = await request.json();

    if (!agentType || !input) {
      return NextResponse.json(
        { error: 'agentType and input are required' },
        { status: 400 }
      );
    }

    const response = await runAgent(agentType, input);

    return NextResponse.json({
      response,
      agentType,
    });

  } catch (error) {
    console.error('Agent API error:', error);
    return NextResponse.json(
      { error: 'Agent execution failed' },
      { status: 500 }
    );
  }
}