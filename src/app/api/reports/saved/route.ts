import { NextResponse } from 'next/server';
import { savedReportService } from '@/lib/reports-service';
import { ensureDatabaseSeeded } from '@/lib/db-init';

export async function GET() {
  try {
    await ensureDatabaseSeeded();
    const reports = savedReportService.getAll();
    return NextResponse.json(reports);
  } catch (error) {
    console.error('Error fetching saved reports:', error);
    return NextResponse.json({ error: 'Failed to fetch saved reports' }, { status: 500 });
  }
}


