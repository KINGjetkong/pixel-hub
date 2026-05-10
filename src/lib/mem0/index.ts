import Mem0 from '@mem0ai/mem0-js';

const mem0Client = new Mem0({
  apiKey: process.env.MEM0_API_KEY || '',
});

const USER_ID = process.env.MEM0_USER_ID || 'jetsetfly-madtrades-v6';

export interface MemoryEntry {
  id: string;
  text: string;
  user_id: string;
  agent_id?: string;
  metadata?: Record<string, unknown>;
  created_at: string;
}

export async function addMemory(text: string, metadata?: Record<string, unknown>): Promise<string> {
  const response = await mem0Client.add(text, {
    user_id: USER_ID,
    metadata: metadata || {},
  });
  return response.id || response;
}

export async function searchMemory(query: string, limit = 10): Promise<MemoryEntry[]> {
  const results = await mem0Client.search({
    query,
    user_id: USER_ID,
    limit,
  });
  return results.map((r: { id?: string; text?: string; user_id?: string; agent_id?: string; metadata?: Record<string, unknown>; created_at?: string }) => ({
    id: r.id || '',
    text: r.text || '',
    user_id: r.user_id || USER_ID,
    agent_id: r.agent_id,
    metadata: r.metadata,
    created_at: r.created_at || new Date().toISOString(),
  }));
}

export async function getConversationHistory(conversationId: string): Promise<MemoryEntry[]> {
  return searchMemory(`conversation:${conversationId}`, 50);
}

export async function getRecentMemories(limit = 20): Promise<MemoryEntry[]> {
  return searchMemory('', limit);
}

export async function updateMemory(id: string, text: string): Promise<void> {
  await mem0Client.update(id, { text });
}

export async function deleteMemory(id: string): Promise<void> {
  await mem0Client.delete({ memory_id: id });
}

// RAG context retrieval - combines recent memories + conversation context
export async function getRAGContext(query: string, conversationHistory?: Array<{role: string; content: string}>): Promise<string> {
  const memories = await searchMemory(query, 10);
  
  let context = '## Relevant memories from past sessions:\n';
  if (memories.length > 0) {
    context += memories.map(m => `- ${m.text}`).join('\n');
  } else {
    context += '(No relevant memories found)\n';
  }
  
  if (conversationHistory && conversationHistory.length > 0) {
    context += '\n## Recent conversation:\n';
    context += conversationHistory.slice(-10).map(m => `${m.role}: ${m.content}`).join('\n');
  }
  
  return context;
}