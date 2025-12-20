import { NextResponse } from 'next/server';
import { forecastingService } from '@/lib/forecasting-service';
import { ensureDatabaseSeeded } from '@/lib/db-init';

export async function GET(request: Request) {
  try {
    await ensureDatabaseSeeded();
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId') || 'default';
    const id = searchParams.get('id');
    const analyze = searchParams.get('analyze');

    if (id) {
      const forecast = forecastingService.getById(id);
      if (!forecast) {
        return NextResponse.json({ error: 'Forecast not found' }, { status: 404 });
      }
      return NextResponse.json(forecast);
    }

    if (analyze) {
      const type = searchParams.get('type') as 'income' | 'expense';
      const months = parseInt(searchParams.get('months') || '12');
      const analysis = forecastingService.analyzeHistoricalTrend(type, months);
      return NextResponse.json(analysis);
    }

    const forecasts = forecastingService.getAll(userId);
    return NextResponse.json(forecasts);
  } catch (error) {
    console.error('Error fetching forecasts:', error);
    return NextResponse.json({ error: 'Failed to fetch forecasts' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    await ensureDatabaseSeeded();
    const body = await request.json();
    const { generate, ...forecastData } = body;

    if (generate) {
      // Generate projections based on parameters
      const { baseAmount, growthRate, startDate, endDate, period } = forecastData;
      const projections = forecastingService.generateProjections(
        baseAmount,
        growthRate || 0,
        startDate,
        endDate,
        period
      );
      return NextResponse.json({ projections });
    }

    const forecast = forecastingService.create(forecastData);
    return NextResponse.json(forecast);
  } catch (error) {
    console.error('Error creating forecast:', error);
    return NextResponse.json({ error: 'Failed to create forecast' }, { status: 500 });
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

    const forecast = forecastingService.update(id, updates);
    if (!forecast) {
      return NextResponse.json({ error: 'Forecast not found' }, { status: 404 });
    }

    return NextResponse.json(forecast);
  } catch (error) {
    console.error('Error updating forecast:', error);
    return NextResponse.json({ error: 'Failed to update forecast' }, { status: 500 });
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

    forecastingService.delete(id);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting forecast:', error);
    return NextResponse.json({ error: 'Failed to delete forecast' }, { status: 500 });
  }
}


