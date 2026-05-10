import { getEnabledAgents, getAgent, AgentType, AgentMessage } from './types';
import { addMemory, searchMemory } from '../mem0';

const AI_PROVIDER_URL = process.env.AI_PROVIDER_URL || 'https://api.openai.com/v1';
const AI_API_KEY = process.env.OPENAI_API_KEY;

// Route message to appropriate agent(s)
export async function routeToAgent(
  message: string,
  agentTypes: AgentType[],
  context: AgentMessage[] = []
): Promise<AgentMessage[]> {
  const responses: AgentMessage[] = [];
  
  for (const agentType of agentTypes) {
    const agent = getAgent(agentType);
    if (!agent) continue;
    
    // Build prompt with agent personality + context
    const systemPrompt = agent.systemPrompt;
    const chatHistory = context.map(m => `${m.role}: ${m.content}`).join('\n');
    const fullPrompt = `${systemPrompt}\n\n## Recent conversation:\n${chatHistory}\n\n## User message:\n${message}`;
    
    try {
      const response = await callAI({
        prompt: fullPrompt,
        system: systemPrompt,
        model: 'gpt-4o-mini',
      });
      
      responses.push({
        role: 'agent',
        content: response,
        agentType,
        timestamp: Date.now(),
      });
      
      // Store interaction in Mem0 for RAG
      await addMemory(
        `[${agentType} agent]: ${response}`,
        { agentType, input: message }
      );
    } catch (error) {
      console.error(`Agent ${agentType} failed:`, error);
    }
  }
  
  return responses;
}

// Multi-agent coordination for complex tasks
export async function runMultiAgentPipeline(
  message: string,
  pipeline: AgentType[]
): Promise<AgentMessage[]> {
  const allResponses: AgentMessage[] = [];
  let currentMessage = message;
  
  for (const agentType of pipeline) {
    const responses = await routeToAgent(
      currentMessage,
      [agentType],
      allResponses
    );
    
    if (responses.length > 0) {
      allResponses.push(...responses);
      // Last response becomes input for next agent
      currentMessage = responses[responses.length - 1].content;
    }
  }
  
  return allResponses;
}

// Frontend agent code generation endpoint
export async function generateFrontendCode(
  description: string,
  framework: 'react' | 'html' | 'nextjs' = 'react'
): Promise<string> {
  const responses = await routeToAgent(
    `Generate ${framework} code for: ${description}. Only output code, no explanations.`,
    ['frontend'],
    []
  );
  
  return responses[0]?.content || '';
}

// Reddit research pipeline
export async function researchReddit(topic: string): Promise<string> {
  const responses = await routeToAgent(
    `Research this topic on Reddit, find relevant communities and discussions: ${topic}`,
    ['reddit', 'reality'], // reddit for finding, reality for accuracy
    []
  );
  
  return responses.map(r => r.content).join('\n\n');
}

// Funnel page generation (from ai-funnel-builder-pro)
export async function generateFunnelPage(
  template: string,
  product: string,
  style: Record<string, string>
): Promise<{ html: string; css: string }> {
  const responses = await routeToAgent(
    `Generate a sales funnel page using template "${template}" for product "${product}". 
Style: ${JSON.stringify(style)}.
Return HTML + CSS, mark clearly with <!-- HTML --> and <!-- CSS --> sections.`,
    ['frontend', 'whimsy'], // frontend for code, whimsy for persuasion copy
    []
  );
  
  const content = responses.map(r => r.content).join('\n');
  
  // Parse HTML and CSS sections
  const htmlMatch = content.match(/<!-- HTML -->([\s\S]*?)<!-- CSS -->/);
  const cssMatch = content.match(/<!-- CSS -->([\s\S]*?)$/);
  
  return {
    html: htmlMatch?.[1] || '<div>Generation failed</div>',
    css: cssMatch?.[1] || '',
  };
}

async function callAI(opts: { prompt: string; system?: string; model?: string }): Promise<string> {
  // If no API key, return simulated response
  if (!AI_API_KEY) {
    return `[Simulated AI response to: ${opts.prompt.slice(0, 50)}...]`;
  }
  
  try {
    const response = await fetch(`${AI_PROVIDER_URL}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${AI_API_KEY}`,
      },
      body: JSON.stringify({
        model: opts.model || 'gpt-4o-mini',
        messages: [
          ...(opts.system ? [{ role: 'system', content: opts.system }] : []),
          { role: 'user', content: opts.prompt },
        ],
        max_tokens: 2000,
        temperature: 0.7,
      }),
    });
    
    const data = await response.json();
    return data.choices?.[0]?.message?.content || '';
  } catch (error) {
    console.error('AI call failed:', error);
    return 'AI call failed. Please check your API configuration.';
  }
}

// Run a specific agent by type
export async function runAgent(agentType: AgentType, input: string): Promise<string> {
  const responses = await routeToAgent(input, [agentType], []);
  return responses[0]?.content || 'Agent returned no response.';
}