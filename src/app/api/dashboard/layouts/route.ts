import { NextResponse } from 'next/server';
import { dashboardCustomizationService } from '@/lib/dashboard-customization-service';
import { ensureDatabaseSeeded } from '@/lib/db-init';

export async function GET(request: Request) {
  try {
    await ensureDatabaseSeeded();
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId') || 'default';
    const defaultOnly = searchParams.get('default') === 'true';

    if (defaultOnly) {
      const layout = dashboardCustomizationService.getDefaultLayout(userId);
      if (!layout) {
        return NextResponse.json({ error: 'No default layout found' }, { status: 404 });
      }
      return NextResponse.json(layout);
    }

    const layouts = dashboardCustomizationService.getLayouts(userId);
    return NextResponse.json(layouts);
  } catch (error) {
    console.error('Error fetching layouts:', error);
    return NextResponse.json({ error: 'Failed to fetch layouts' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    await ensureDatabaseSeeded();
    const body = await request.json();
    const layout = dashboardCustomizationService.createLayout(body);
    return NextResponse.json(layout);
  } catch (error) {
    console.error('Error creating layout:', error);
    return NextResponse.json({ error: 'Failed to create layout' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    await ensureDatabaseSeeded();
    const body = await request.json();
    const { id, ...updates } = body;

    if (!id) {
      return NextResponse.json({ error: 'ID required' }, { status: 400 });
    }

    const layout = dashboardCustomizationService.updateLayout(id, updates);
    if (!layout) {
      return NextResponse.json({ error: 'Layout not found' }, { status: 404 });
    }

    return NextResponse.json(layout);
  } catch (error) {
    console.error('Error updating layout:', error);
    return NextResponse.json({ error: 'Failed to update layout' }, { status: 500 });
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

    dashboardCustomizationService.deleteLayout(id);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting layout:', error);
    return NextResponse.json({ error: 'Failed to delete layout' }, { status: 500 });
  }
}


