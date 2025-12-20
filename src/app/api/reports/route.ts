import { NextResponse } from 'next/server';
import {
  generateIncomeExpenseReport,
  generateCategoryBreakdown,
  generateCashFlowReport,
  generateProfitLossReport,
  savedReportService,
  type ReportFilters,
} from '@/lib/reports-service';
import { ensureDatabaseSeeded } from '@/lib/db-init';

export async function GET(request: Request) {
  try {
    await ensureDatabaseSeeded();
    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type');
    const startDate = searchParams.get('startDate');
    const endDate = searchParams.get('endDate');

    if (!type) {
      return NextResponse.json({ error: 'Report type is required' }, { status: 400 });
    }

    const filters: ReportFilters = {
      startDate: startDate || undefined,
      endDate: endDate || undefined,
      walletIds: searchParams.get('walletIds')?.split(',').filter(Boolean),
      categories: searchParams.get('categories')?.split(',').filter(Boolean),
      types: searchParams.get('types')?.split(',') as ('income' | 'expense')[] | undefined,
      statuses: searchParams.get('statuses')?.split(',').filter(Boolean),
    };

    let result;

    switch (type) {
      case 'income_expense':
        result = generateIncomeExpenseReport(filters);
        break;
      case 'category_breakdown':
        result = generateCategoryBreakdown(filters);
        break;
      case 'cash_flow':
        if (!startDate || !endDate) {
          return NextResponse.json({ error: 'startDate and endDate are required for cash flow report' }, { status: 400 });
        }
        result = generateCashFlowReport(startDate, endDate);
        break;
      case 'profit_loss':
        if (!startDate || !endDate) {
          return NextResponse.json({ error: 'startDate and endDate are required for profit/loss report' }, { status: 400 });
        }
        result = generateProfitLossReport(startDate, endDate);
        break;
      default:
        return NextResponse.json({ error: 'Invalid report type' }, { status: 400 });
    }

    return NextResponse.json(result);
  } catch (error) {
    console.error('Error generating report:', error);
    return NextResponse.json({ error: 'Failed to generate report' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    await ensureDatabaseSeeded();
    const body = await request.json();
    const { action, ...data } = body;

    if (action === 'save') {
      const report = savedReportService.create(data);
      return NextResponse.json(report);
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  } catch (error) {
    console.error('Error saving report:', error);
    return NextResponse.json({ error: 'Failed to save report' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    await ensureDatabaseSeeded();
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Report ID is required' }, { status: 400 });
    }

    savedReportService.delete(id);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting report:', error);
    return NextResponse.json({ error: 'Failed to delete report' }, { status: 500 });
  }
}


