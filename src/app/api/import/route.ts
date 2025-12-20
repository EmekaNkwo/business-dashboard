import { NextResponse } from 'next/server';
import { importService, ExportData } from '@/lib/export-service';
import { ensureDatabaseSeeded } from '@/lib/db-init';

export async function POST(request: Request) {
  try {
    await ensureDatabaseSeeded();
    const body = await request.json();

    // Validate import data
    const validation = importService.validateImportData(body);
    if (!validation.valid) {
      return NextResponse.json(
        { error: 'Invalid import data', errors: validation.errors },
        { status: 400 }
      );
    }

    // Import data
    const result = await importService.importAll(body as ExportData);

    if (!result.success) {
      return NextResponse.json(
        { error: 'Import completed with errors', errors: result.errors },
        { status: 200 } // Still return 200 as some data may have been imported
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Data imported successfully',
    });
  } catch (error) {
    console.error('Error importing data:', error);
    return NextResponse.json(
      { error: 'Failed to import data', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}


