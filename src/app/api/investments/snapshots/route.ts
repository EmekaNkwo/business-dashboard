import { NextResponse } from 'next/server';
import { portfolioSnapshotService } from '@/lib/investments-service';
import { ensureDatabaseSeeded } from '@/lib/db-init';

export async function GET(request: Request) {
  try {
    await ensureDatabaseSeeded();
    const { searchParams } = new URL(request.url);
    const limit = searchParams.get('limit') ? parseInt(searchParams.get('limit')!) : undefined;

    const snapshots = portfolioSnapshotService.getAll(limit);
    return NextResponse.json(snapshots);
  } catch (error) {
    console.error('Error fetching portfolio snapshots:', error);
    return NextResponse.json({ error: 'Failed to fetch portfolio snapshots' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    await ensureDatabaseSeeded();
    const snapshot = portfolioSnapshotService.create();
    return NextResponse.json(snapshot);
  } catch (error) {
    console.error('Error creating portfolio snapshot:', error);
    return NextResponse.json({ error: 'Failed to create portfolio snapshot' }, { status: 500 });
  }
}


