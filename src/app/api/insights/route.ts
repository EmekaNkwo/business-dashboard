import { NextResponse } from 'next/server';
import { insightsService } from '@/lib/insights-service';
import { ensureDatabaseSeeded } from '@/lib/db-init';

export async function GET(request: Request) {
  try {
    await ensureDatabaseSeeded();
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId') || 'default';
    const unreadOnly = searchParams.get('unreadOnly') === 'true';
    const generate = searchParams.get('generate') === 'true';

    if (generate) {
      const insights = insightsService.generateInsights(userId);
      return NextResponse.json({ insights, count: insights.length });
    }

    const insights = insightsService.getAll(userId, unreadOnly);
    return NextResponse.json(insights);
  } catch (error) {
    console.error('Error fetching insights:', error);
    return NextResponse.json({ error: 'Failed to fetch insights' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    await ensureDatabaseSeeded();
    const body = await request.json();
    const { action, id } = body;

    if (action === 'markAsRead' && id) {
      insightsService.markAsRead(id);
      return NextResponse.json({ success: true });
    }

    if (action === 'markAllAsRead') {
      const userId = body.userId || 'default';
      insightsService.markAllAsRead(userId);
      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  } catch (error) {
    console.error('Error updating insight:', error);
    return NextResponse.json({ error: 'Failed to update insight' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    await ensureDatabaseSeeded();
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'ID required' }, { status: 400 });
    }

    insightsService.delete(id);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting insight:', error);
    return NextResponse.json({ error: 'Failed to delete insight' }, { status: 500 });
  }
}


