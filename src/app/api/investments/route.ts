import { NextResponse } from 'next/server';
import { investmentService, portfolioSnapshotService } from '@/lib/investments-service';
import { ensureDatabaseSeeded } from '@/lib/db-init';

export async function GET(request: Request) {
  try {
    await ensureDatabaseSeeded();
    const { searchParams } = new URL(request.url);
    const walletId = searchParams.get('walletId');
    const type = searchParams.get('type');
    const summary = searchParams.get('summary') === 'true';
    const allocation = searchParams.get('allocation') === 'true';

    if (summary) {
      const portfolioSummary = investmentService.getPortfolioSummary();
      return NextResponse.json(portfolioSummary);
    }

    if (allocation) {
      const assetAllocation = investmentService.getAssetAllocation();
      return NextResponse.json(assetAllocation);
    }

    if (walletId) {
      const investments = investmentService.getByWalletId(walletId);
      return NextResponse.json(investments);
    }

    if (type) {
      const investments = investmentService.getByType(type as any);
      return NextResponse.json(investments);
    }

    const investments = investmentService.getAll();
    return NextResponse.json(investments);
  } catch (error) {
    console.error('Error fetching investments:', error);
    return NextResponse.json({ error: 'Failed to fetch investments' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    await ensureDatabaseSeeded();
    const body = await request.json();
    const investment = investmentService.create(body);
    return NextResponse.json(investment);
  } catch (error) {
    console.error('Error creating investment:', error);
    return NextResponse.json({ error: 'Failed to create investment' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    await ensureDatabaseSeeded();
    const body = await request.json();
    const { id, ...updates } = body;

    if (!id) {
      return NextResponse.json({ error: 'Investment ID is required' }, { status: 400 });
    }

    const investment = investmentService.update(id, updates);
    return NextResponse.json(investment);
  } catch (error) {
    console.error('Error updating investment:', error);
    return NextResponse.json({ error: 'Failed to update investment' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    await ensureDatabaseSeeded();
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Investment ID is required' }, { status: 400 });
    }

    investmentService.delete(id);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting investment:', error);
    return NextResponse.json({ error: 'Failed to delete investment' }, { status: 500 });
  }
}


