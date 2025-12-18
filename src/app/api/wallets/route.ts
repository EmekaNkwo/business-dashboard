import { NextRequest, NextResponse } from 'next/server';
import { walletService } from '@/lib/db-service';
import { Wallet } from '@/components/dashboard/wallets-page/walletsData';
import { ensureDatabaseSeeded } from '@/lib/db-init';

export async function GET() {
  try {
    // Ensure database is seeded before fetching
    await ensureDatabaseSeeded();
    const wallets = walletService.getAll();
    return NextResponse.json(wallets);
  } catch (error) {
    console.error('Error fetching wallets:', error);
    return NextResponse.json({ error: 'Failed to fetch wallets' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const wallet = walletService.create(body);
    return NextResponse.json(wallet, { status: 201 });
  } catch (error) {
    console.error('Error creating wallet:', error);
    return NextResponse.json({ error: 'Failed to create wallet' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, ...updates } = body;
    if (!id) {
      return NextResponse.json({ error: 'Wallet ID is required' }, { status: 400 });
    }
    const wallet = walletService.update(id, updates);
    return NextResponse.json(wallet);
  } catch (error) {
    console.error('Error updating wallet:', error);
    return NextResponse.json({ error: 'Failed to update wallet' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (!id) {
      return NextResponse.json({ error: 'Wallet ID is required' }, { status: 400 });
    }
    walletService.delete(id);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting wallet:', error);
    return NextResponse.json({ error: 'Failed to delete wallet' }, { status: 500 });
  }
}

