import { NextRequest, NextResponse } from 'next/server';
import { searchMemory, addMemory, getRAGContext } from '@/lib/mem0';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('query') || '';
  const limit = parseInt(searchParams.get('limit') || '10', 10);

  try {
    const memories = await searchMemory(query, limit);
    return NextResponse.json({ memories });
  } catch (error) {
    console.error('RAG search error:', error);
    return NextResponse.json({ memories: [], error: 'Search failed' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const { text, metadata } = await request.json();

    if (!text) {
      return NextResponse.json({ error: 'Text is required' }, { status: 400 });
    }

    const id = await addMemory(text, metadata);
    return NextResponse.json({ id, success: true });

  } catch (error) {
    console.error('RAG add error:', error);
    return NextResponse.json(
      { error: 'Failed to add memory' },
      { status: 500 }
    );
  }
}