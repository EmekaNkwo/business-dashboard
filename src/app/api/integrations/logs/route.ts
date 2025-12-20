import { NextResponse } from 'next/server';
import { integrationsService } from '@/lib/integrations-service';
import { ensureDatabaseSeeded } from '@/lib/db-init';

export async function GET(request: Request) {
  try {
    await ensureDatabaseSeeded();
    const { searchParams } = new URL(request.url);
    const integrationId = searchParams.get('integrationId');
    const limit = parseInt(searchParams.get('limit') || '50');

    if (!integrationId) {
      return NextResponse.json({ error: 'Integration ID required' }, { status: 400 });
    }

    const logs = integrationsService.getLogs(integrationId, limit);
    return NextResponse.json(logs);
  } catch (error) {
    console.error('Error fetching integration logs:', error);
    return NextResponse.json({ error: 'Failed to fetch logs' }, { status: 500 });
  }
}


