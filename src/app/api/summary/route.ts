import { NextResponse } from 'next/server';
import { summaryService } from '@/lib/db-service';
import { ensureDatabaseSeeded } from '@/lib/db-init';

export async function GET(request: Request) {
  try {
    // Ensure database is seeded before fetching
    await ensureDatabaseSeeded();
    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type');

    if (type === 'weekly') {
      const data = summaryService.getWeeklyData();
      return NextResponse.json(data);
    } else if (type === 'monthly') {
      const data = summaryService.getMonthlyData();
      return NextResponse.json(data);
    } else if (type === 'metrics') {
      const data = summaryService.getMetrics();
      return NextResponse.json(data);
    } else if (type === 'average-cards') {
      const data = summaryService.getAverageCards();
      return NextResponse.json(data);
    } else {
      return NextResponse.json({
        weekly: summaryService.getWeeklyData(),
        monthly: summaryService.getMonthlyData(),
        metrics: summaryService.getMetrics(),
        averageCards: summaryService.getAverageCards(),
      });
    }
  } catch (error) {
    console.error('Error fetching summary data:', error);
    return NextResponse.json({ error: 'Failed to fetch summary data' }, { status: 500 });
  }
}

