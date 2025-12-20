import { NextResponse } from 'next/server';
import { dashboardCustomizationService } from '@/lib/dashboard-customization-service';
import { ensureDatabaseSeeded } from '@/lib/db-init';

export async function GET(request: Request) {
  try {
    await ensureDatabaseSeeded();
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId') || 'default';

    const widgets = dashboardCustomizationService.getWidgets(userId);
    return NextResponse.json(widgets);
  } catch (error) {
    console.error('Error fetching widgets:', error);
    return NextResponse.json({ error: 'Failed to fetch widgets' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    await ensureDatabaseSeeded();
    const body = await request.json();
    const widget = dashboardCustomizationService.createWidget(body);
    return NextResponse.json(widget);
  } catch (error) {
    console.error('Error creating widget:', error);
    return NextResponse.json({ error: 'Failed to create widget' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    await ensureDatabaseSeeded();
    const body = await request.json();
    const { action, ...data } = body;

    if (action === 'reorder') {
      const { userId, widgetIds } = data;
      dashboardCustomizationService.reorderWidgets(userId, widgetIds);
      return NextResponse.json({ success: true });
    }

    if (action === 'update' && data.id) {
      const { id, ...updates } = data;
      const widget = dashboardCustomizationService.updateWidget(id, updates);
      if (!widget) {
        return NextResponse.json({ error: 'Widget not found' }, { status: 404 });
      }
      return NextResponse.json(widget);
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  } catch (error) {
    console.error('Error updating widgets:', error);
    return NextResponse.json({ error: 'Failed to update widgets' }, { status: 500 });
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

    dashboardCustomizationService.deleteWidget(id);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting widget:', error);
    return NextResponse.json({ error: 'Failed to delete widget' }, { status: 500 });
  }
}


