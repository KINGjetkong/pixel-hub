import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Database {
  public: {
    Tables: {
      personas: {
        Row: {
          id: string;
          name: string;
          description: string;
          avatar_url: string;
          system_prompt: string;
          config: Record<string, unknown>;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['personas']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['personas']['Insert']>;
      };
      chat_messages: {
        Row: {
          id: string;
          session_id: string;
          role: 'user' | 'assistant' | 'system';
          content: string;
          metadata: Record<string, unknown>;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['chat_messages']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['chat_messages']['Insert']>;
      };
      funnel_pages: {
        Row: {
          id: string;
          name: string;
          template_id: string;
          html_content: string;
          css_content: string;
          status: 'draft' | 'published';
          metadata: Record<string, unknown>;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['funnel_pages']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['funnel_pages']['Insert']>;
      };
      agent_configs: {
        Row: {
          id: string;
          agent_type: 'reddit' | 'frontend' | 'whimsy' | 'reality' | 'hermes' | 'pixel';
          config: Record<string, unknown>;
          enabled: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['agent_configs']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['agent_configs']['Insert']>;
      };
    };
  };
}

// Supabase schema for Pixel Hub
// Run this SQL in Supabase SQL Editor to create tables:
// 
// create table personas (
//   id uuid default gen_random_uuid() primary key,
//   name text not null,
//   description text,
//   avatar_url text,
//   system_prompt text,
//   config jsonb default '{}',
//   created_at timestamptz default now(),
//   updated_at timestamptz default now()
// );
//
// create table chat_sessions (
//   id uuid default gen_random_uuid() primary key,
//   persona_id uuid references personas(id),
//   created_at timestamptz default now(),
//   updated_at timestamptz default now()
// );
//
// create table chat_messages (
//   id uuid default gen_random_uuid() primary key,
//   session_id uuid references chat_sessions(id) on delete cascade,
//   role text not null check (role in ('user', 'assistant', 'system')),
//   content text not null,
//   metadata jsonb default '{}',
//   created_at timestamptz default now()
// );
//
// create table funnel_pages (
//   id uuid default gen_random_uuid() primary key,
//   name text not null,
//   template_id text,
//   html_content text,
//   css_content text,
//   status text default 'draft' check (status in ('draft', 'published')),
//   metadata jsonb default '{}',
//   created_at timestamptz default now(),
//   updated_at timestamptz default now()
// );
//
// create table agent_configs (
//   id uuid default gen_random_uuid() primary key,
//   agent_type text not null,
//   config jsonb default '{}',
//   enabled boolean default true,
//   created_at timestamptz default now(),
//   updated_at timestamptz default now()
// );

export async function getPersonas() {
  const { data, error } = await supabase.from('personas').select('*').order('created_at', { ascending: false });
  if (error) throw error;
  return data;
}

export async function createPersona(persona: Database['public']['Tables']['personas']['Insert']) {
  const { data, error } = await supabase.from('personas').insert(persona).select().single();
  if (error) throw error;
  return data;
}

export async function getChatHistory(sessionId: string) {
  const { data, error } = await supabase
    .from('chat_messages')
    .select('*')
    .eq('session_id', sessionId)
    .order('created_at', { ascending: true });
  if (error) throw error;
  return data;
}

export async function saveChatMessage(message: Database['public']['Tables']['chat_messages']['Insert']) {
  const { data, error } = await supabase.from('chat_messages').insert(message).select().single();
  if (error) throw error;
  return data;
}

export async function getFunnelPages() {
  const { data, error } = await supabase.from('funnel_pages').select('*').order('created_at', { ascending: false });
  if (error) throw error;
  return data;
}

export async function createFunnelPage(page: Database['public']['Tables']['funnel_pages']['Insert']) {
  const { data, error } = await supabase.from('funnel_pages').insert(page).select().single();
  if (error) throw error;
  return data;
}

export async function updateFunnelPage(id: string, updates: Database['public']['Tables']['funnel_pages']['Update']) {
  const { data, error } = await supabase.from('funnel_pages').update(updates).eq('id', id).select().single();
  if (error) throw error;
  return data;
}

export async function getAgentConfigs() {
  const { data, error } = await supabase.from('agent_configs').select('*').eq('enabled', true);
  if (error) throw error;
  return data;
}

export async function saveAgentConfig(config: Database['public']['Tables']['agent_configs']['Insert']) {
  const { data, error } = await supabase.from('agent_configs').upsert(config).select().single();
  if (error) throw error;
  return data;
}