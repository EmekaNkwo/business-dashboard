import { NextResponse } from 'next/server';
import { searchService } from '@/lib/search-service';
import { ensureDatabaseSeeded } from '@/lib/db-init';

export async function GET(request: Request) {
  try {
    await ensureDatabaseSeeded();
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q') || '';
    const limit = searchParams.get('limit') ? parseInt(searchParams.get('limit')!) : 5;

    const suggestions = searchService.getSearchSuggestions(query, limit);
    return NextResponse.json(suggestions);
  } catch (error) {
    console.error('Error getting search suggestions:', error);
    return NextResponse.json({ error: 'Failed to get suggestions' }, { status: 500 });
  }
}


