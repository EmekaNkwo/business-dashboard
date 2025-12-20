import { NextRequest, NextResponse } from 'next/server';
import { receiptService } from '@/lib/receipts-service';
import { ensureDatabaseSeeded } from '@/lib/db-init';
import fs from 'fs';
import path from 'path';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await ensureDatabaseSeeded();
    const { id } = await params;
    const receipt = receiptService.getById(id);

    if (!receipt) {
      return NextResponse.json({ error: 'Receipt not found' }, { status: 404 });
    }

    // Return file
    const filePath = receiptService.getStoragePath(receipt.filePath);
    if (!fs.existsSync(filePath)) {
      return NextResponse.json({ error: 'File not found' }, { status: 404 });
    }

    const fileBuffer = fs.readFileSync(filePath);
    const mimeType = receipt.mimeType || 'application/octet-stream';

    return new NextResponse(fileBuffer, {
      headers: {
        'Content-Type': mimeType,
        'Content-Disposition': `inline; filename="${receipt.fileName}"`,
      },
    });
  } catch (error) {
    console.error('Error fetching receipt file:', error);
    return NextResponse.json({ error: 'Failed to fetch receipt file' }, { status: 500 });
  }
}

