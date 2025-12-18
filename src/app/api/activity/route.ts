import { NextResponse } from 'next/server';
import { activityService } from '@/lib/db-service';
import { ensureDatabaseSeeded } from '@/lib/db-init';

export async function GET() {
  try {
    // Ensure database is seeded before fetching
    await ensureDatabaseSeeded();
    const activityData = activityService.getAll();
    return NextResponse.json(activityData);
  } catch (error) {
    console.error('Error fetching activity data:', error);
    return NextResponse.json({ error: 'Failed to fetch activity data' }, { status: 500 });
  }
}

