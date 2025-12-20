import { NextRequest, NextResponse } from 'next/server';
import { receiptService, Receipt } from '@/lib/receipts-service';
import { ensureDatabaseSeeded } from '@/lib/db-init';
import fs from 'fs';
import path from 'path';

export async function GET(request: Request) {
  try {
    await ensureDatabaseSeeded();
    const { searchParams } = new URL(request.url);
    const transactionId = searchParams.get('transactionId');

    if (transactionId) {
      const receipts = receiptService.getByTransactionId(transactionId);
      return NextResponse.json(receipts);
    }

    const receipts = receiptService.getAll();
    return NextResponse.json(receipts);
  } catch (error) {
    console.error('Error fetching receipts:', error);
    return NextResponse.json({ error: 'Failed to fetch receipts' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    await ensureDatabaseSeeded();
    const formData = await request.formData();
    const file = formData.get('file') as File;
    const transactionId = formData.get('transactionId') as string | null;
    const description = formData.get('description') as string | null;
    const amount = formData.get('amount') as string | null;
    const merchant = formData.get('merchant') as string | null;
    const category = formData.get('category') as string | null;
    const tags = formData.get('tags') as string | null;

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    // Generate unique filename
    const timestamp = Date.now();
    const originalName = file.name;
    const extension = path.extname(originalName);
    const fileName = `${timestamp}-${Math.random().toString(36).substr(2, 9)}${extension}`;
    const filePath = receiptService.getStoragePath(fileName);

    // Save file
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    fs.writeFileSync(filePath, buffer);

    // Create receipt record
    const receipt = receiptService.create({
      transactionId: transactionId || undefined,
      fileName: originalName,
      filePath: fileName,
      fileSize: file.size,
      mimeType: file.type,
      description: description || undefined,
      amount: amount || undefined,
      merchant: merchant || undefined,
      category: category || undefined,
      tags: tags ? JSON.parse(tags) : undefined,
    });

    return NextResponse.json(receipt);
  } catch (error) {
    console.error('Error uploading receipt:', error);
    return NextResponse.json({ error: 'Failed to upload receipt' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    await ensureDatabaseSeeded();
    const body = await request.json();
    const { id, ...updates } = body;

    if (!id) {
      return NextResponse.json({ error: 'Receipt ID is required' }, { status: 400 });
    }

    const receipt = receiptService.update(id, updates);
    return NextResponse.json(receipt);
  } catch (error) {
    console.error('Error updating receipt:', error);
    return NextResponse.json({ error: 'Failed to update receipt' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    await ensureDatabaseSeeded();
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Receipt ID is required' }, { status: 400 });
    }

    receiptService.delete(id);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting receipt:', error);
    return NextResponse.json({ error: 'Failed to delete receipt' }, { status: 500 });
  }
}


