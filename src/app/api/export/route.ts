import { NextResponse } from 'next/server';
import { exportService } from '@/lib/export-service';
import { ensureDatabaseSeeded } from '@/lib/db-init';

export async function GET(request: Request) {
  try {
    await ensureDatabaseSeeded();
    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type') || 'all';
    const format = searchParams.get('format') || 'json';

    let data: any;
    let filename: string;

    switch (type) {
      case 'all':
        data = exportService.exportAll();
        filename = `investiq-export-${new Date().toISOString().split('T')[0]}.${format}`;
        break;
      case 'wallets':
        data = exportService.exportWallets();
        filename = `wallets-export-${new Date().toISOString().split('T')[0]}.${format}`;
        break;
      case 'transactions':
        data = exportService.exportTransactions();
        filename = `transactions-export-${new Date().toISOString().split('T')[0]}.${format}`;
        break;
      case 'activities':
        data = exportService.exportActivities();
        filename = `activities-export-${new Date().toISOString().split('T')[0]}.${format}`;
        break;
      case 'receipts':
        data = exportService.exportReceipts();
        filename = `receipts-export-${new Date().toISOString().split('T')[0]}.${format}`;
        break;
      case 'investments':
        data = exportService.exportInvestments();
        filename = `investments-export-${new Date().toISOString().split('T')[0]}.${format}`;
        break;
      case 'tags':
        data = exportService.exportTags();
        filename = `tags-export-${new Date().toISOString().split('T')[0]}.${format}`;
        break;
      case 'reports':
        data = exportService.exportReports();
        filename = `reports-export-${new Date().toISOString().split('T')[0]}.${format}`;
        break;
      default:
        return NextResponse.json({ error: 'Invalid export type' }, { status: 400 });
    }

    if (format === 'csv') {
      // Convert to CSV
      let csvContent: string;
      if (type === 'all') {
        // For all data, export as JSON (CSV doesn't work well for nested data)
        csvContent = exportService.exportToJSON(data);
      } else {
        // Get headers from first item
        const headers = data.length > 0 ? Object.keys(data[0]) : [];
        csvContent = exportService.exportToCSV(data, headers);
      }

      return new NextResponse(csvContent, {
        headers: {
          'Content-Type': 'text/csv',
          'Content-Disposition': `attachment; filename="${filename}"`,
        },
      });
    } else {
      // JSON format
      const jsonContent = exportService.exportToJSON(data);

      return new NextResponse(jsonContent, {
        headers: {
          'Content-Type': 'application/json',
          'Content-Disposition': `attachment; filename="${filename}"`,
        },
      });
    }
  } catch (error) {
    console.error('Error exporting data:', error);
    return NextResponse.json({ error: 'Failed to export data' }, { status: 500 });
  }
}


