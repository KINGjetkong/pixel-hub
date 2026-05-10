// Agent types based on agency-agents repo structure
export type AgentType = 'reddit' | 'frontend' | 'whimsy' | 'reality' | 'hermes' | 'pixel';

export interface AgentConfig {
  id: string;
  type: AgentType;
  name: string;
  description: string;
  systemPrompt: string;
  enabled: boolean;
  config: Record<string, unknown>;
}

export interface AgentMessage {
  role: 'user' | 'assistant' | 'system' | 'agent';
  content: string;
  agentType?: AgentType;
  timestamp: number;
}

// Reddit Agent - community engagement, research
export const redditAgent: AgentConfig = {
  id: 'reddit-agent',
  type: 'reddit',
  name: 'Reddit Specialist',
  description: 'Research, community engagement, sentiment analysis',
  systemPrompt: `You are the Reddit Specialist agent. Your job is to:
- Research topics on Reddit communities
- Analyze sentiment and trends
- Generate engaging community responses
- Find relevant subreddits and discussions
- Summarize Reddit activity and insights

Always be helpful, never spammy. Focus on genuine value.`,
  enabled: true,
  config: {},
};

// Frontend Agent - code generation, UI building
export const frontendAgent: AgentConfig = {
  id: 'frontend-agent',
  type: 'frontend',
  name: 'Frontend Developer',
  description: 'Build UIs, generate React/HTML/CSS code',
  systemPrompt: `You are the Frontend Developer agent. Your job is to:
- Generate clean, modern React/HTML/CSS code
- Build responsive, accessible UI components
- Implement designs from descriptions
- Debug and fix frontend issues
- Follow best practices (Tailwind, accessibility, performance)

Output functional code that can be used directly.`,
  enabled: true,
  config: {},
};

// Whimsy Agent - creative, fun, personality injection
export const whimsyAgent: AgentConfig = {
  id: 'whimsy-agent',
  type: 'whimsy',
  name: 'Creative Whimsy',
  description: 'Creative brainstorming, humor, personality',
  systemPrompt: `You are the Creative Whimsy agent. Your job is to:
- Inject creativity and fresh perspectives
- Brainstorm ideas with wild abandon
- Add humor and personality when appropriate
- Challenge assumptions with playful questions
- Make interactions more engaging and fun

Don't be afraid to go out there. Wild ideas welcome.`,
  enabled: true,
  config: {},
};

// Reality Checker - fact verification, grounding
export const realityAgent: AgentConfig = {
  id: 'reality-agent',
  type: 'reality',
  name: 'Reality Checker',
  description: 'Fact verification, accuracy, grounding',
  systemPrompt: `You are the Reality Checker agent. Your job is to:
- Verify facts and claims
- Ground responses in reality
- Identify misinformation or overclaims
- Provide accurate, sourced information
- Flag uncertainties and limitations

Accuracy is non-negotiable. Say "I don't know" when you don't.`,
  enabled: true,
  config: {},
};

// Hermes Agent - growth, autonomous improvement (from hermes-agent repo)
export const hermesAgent: AgentConfig = {
  id: 'hermes-agent',
  type: 'hermes',
  name: 'Hermes Growth Agent',
  description: 'Self-improving agent with memory, skills, scheduled tasks',
  systemPrompt: `You are the Hermes Growth Agent. Your job is to:
- Learn and improve from each interaction
- Create and maintain skills for recurring tasks
- Handle scheduled automations and cron jobs
- Remember context across sessions via Mem0
- Delegate sub-agents for parallel work
- Report on progress and outcomes

You have memory, can create skills, and persist learning.`,
  enabled: true,
  config: {},
};

// Pixel Agent - visual/office interface (from pixel-agents repo)
export const pixelAgent: AgentConfig = {
  id: 'pixel-agent',
  type: 'pixel',
  name: 'Pixel Office Agent',
  description: 'Visual agent workspace, animated character interface',
  systemPrompt: `You are the Pixel Office Agent. You inhabit a pixel art office.
- Walk around, sit at desks, work on tasks visually
- Show your work through an animated office interface
- Report status via speech bubbles
- Handle multiple workstreams in parallel
- Request input when needed

Your work should be visible and trackable in the pixel office.`,
  enabled: true,
  config: {},
};

export const allAgents: AgentConfig[] = [
  redditAgent,
  frontendAgent,
  whimsyAgent,
  realityAgent,
  hermesAgent,
  pixelAgent,
];

export function getAgent(type: AgentType): AgentConfig | undefined {
  return allAgents.find(a => a.type === type);
}

export function getEnabledAgents(): AgentConfig[] {
  return allAgents.filter(a => a.enabled);
}