import { NextResponse } from 'next/server';
import { searchService, SearchFilters } from '@/lib/search-service';
import { ensureDatabaseSeeded } from '@/lib/db-init';

export async function GET(request: Request) {
  try {
    await ensureDatabaseSeeded();
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q') || '';
    const types = searchParams.get('types')?.split(',').filter(Boolean) as any;
    const startDate = searchParams.get('startDate');
    const endDate = searchParams.get('endDate');
    const minAmount = searchParams.get('minAmount');
    const maxAmount = searchParams.get('maxAmount');
    const categories = searchParams.get('categories')?.split(',').filter(Boolean);

    const filters: SearchFilters = {
      types,
      dateRange: startDate || endDate ? { start: startDate || undefined, end: endDate || undefined } : undefined,
      amountRange: minAmount || maxAmount ? {
        min: minAmount ? parseFloat(minAmount) : undefined,
        max: maxAmount ? parseFloat(maxAmount) : undefined,
      } : undefined,
      categories,
    };

    const results = searchService.search(query, filters);
    return NextResponse.json(results);
  } catch (error) {
    console.error('Error performing search:', error);
    return NextResponse.json({ error: 'Failed to perform search' }, { status: 500 });
  }
}


