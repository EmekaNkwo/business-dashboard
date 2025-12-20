import { NextResponse } from 'next/server';
import { currencyService } from '@/lib/currency-service';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const action = searchParams.get('action');

    if (action === 'convert') {
      const amount = parseFloat(searchParams.get('amount') || '0');
      const from = searchParams.get('from') || 'USD';
      const to = searchParams.get('to') || 'USD';

      const converted = currencyService.convert(amount, from, to);
      return NextResponse.json({ amount: converted });
    }

    if (action === 'rate') {
      const from = searchParams.get('from') || 'USD';
      const to = searchParams.get('to') || 'USD';

      const rate = currencyService.getExchangeRate(from, to);
      return NextResponse.json({ rate });
    }

    const currencies = currencyService.getAllCurrencies();
    return NextResponse.json(currencies);
  } catch (error) {
    console.error('Error handling currency request:', error);
    return NextResponse.json({ error: 'Failed to process currency request' }, { status: 500 });
  }
}


