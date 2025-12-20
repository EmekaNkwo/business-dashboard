import { NextResponse } from 'next/server';
import { forecastingService } from '@/lib/forecasting-service';
import { ensureDatabaseSeeded } from '@/lib/db-init';

export async function POST(request: Request) {
  try {
    await ensureDatabaseSeeded();
    const body = await request.json();
    const { incomeForecastId, expenseForecastId } = body;

    if (!incomeForecastId || !expenseForecastId) {
      return NextResponse.json(
        { error: 'Both income and expense forecast IDs are required' },
        { status: 400 }
      );
    }

    const incomeForecast = forecastingService.getById(incomeForecastId);
    const expenseForecast = forecastingService.getById(expenseForecastId);

    if (!incomeForecast || !expenseForecast) {
      return NextResponse.json({ error: 'Forecast not found' }, { status: 404 });
    }

    const cashFlow = forecastingService.calculateCashFlowForecast(
      incomeForecast,
      expenseForecast
    );

    return NextResponse.json({ projections: cashFlow });
  } catch (error) {
    console.error('Error calculating cash flow forecast:', error);
    return NextResponse.json({ error: 'Failed to calculate cash flow forecast' }, { status: 500 });
  }
}


