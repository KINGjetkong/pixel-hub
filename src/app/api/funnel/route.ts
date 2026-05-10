import { NextRequest, NextResponse } from 'next/server';
import { createAndSaveFunnel, getFunnelPages, publishFunnel, duplicateFunnel } from '@/lib/funnel';

export async function GET() {
  try {
    const pages = await getFunnelPages();
    return NextResponse.json({ pages });
  } catch (error) {
    // Return empty pages if DB not set up
    return NextResponse.json({ pages: [] });
  }
}

export async function POST(request: NextRequest) {
  try {
    const { action, ...data } = await request.json();

    switch (action) {
      case 'create': {
        const page = await createAndSaveFunnel(
          data.name,
          data.templateId,
          data.productDescription,
          data.styles || {}
        );
        return NextResponse.json({ page });
      }
      case 'publish': {
        const page = await publishFunnel(data.pageId);
        return NextResponse.json({ page });
      }
      case 'duplicate': {
        const page = await duplicateFunnel(data.pageId, data.newName);
        return NextResponse.json({ page });
      }
      default:
        return NextResponse.json({ error: 'Unknown action' }, { status: 400 });
    }

  } catch (error) {
    console.error('Funnel API error:', error);
    return NextResponse.json(
      { error: 'Funnel operation failed' },
      { status: 500 }
    );
  }
}