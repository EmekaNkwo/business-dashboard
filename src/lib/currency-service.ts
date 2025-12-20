// Currency service for multi-currency support
// In a real app, this would fetch live exchange rates from an API

export interface Currency {
  code: string;
  name: string;
  symbol: string;
  rate: number; // Exchange rate to base currency (USD)
}

export const BASE_CURRENCY = 'USD';

// Mock exchange rates - in production, fetch from an API like exchangerate-api.com
const EXCHANGE_RATES: Record<string, number> = {
  USD: 1.0,
  EUR: 0.92,
  GBP: 0.79,
  JPY: 149.5,
  CAD: 1.35,
  AUD: 1.52,
  CHF: 0.88,
  CNY: 7.24,
  INR: 83.12,
  BTC: 0.000023, // Bitcoin
  ETH: 0.00038, // Ethereum
};

export const SUPPORTED_CURRENCIES: Currency[] = [
  { code: 'USD', name: 'US Dollar', symbol: '$', rate: 1.0 },
  { code: 'EUR', name: 'Euro', symbol: '€', rate: 0.92 },
  { code: 'GBP', name: 'British Pound', symbol: '£', rate: 0.79 },
  { code: 'JPY', name: 'Japanese Yen', symbol: '¥', rate: 149.5 },
  { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$', rate: 1.35 },
  { code: 'AUD', name: 'Australian Dollar', symbol: 'A$', rate: 1.52 },
  { code: 'CHF', name: 'Swiss Franc', symbol: 'CHF', rate: 0.88 },
  { code: 'CNY', name: 'Chinese Yuan', symbol: '¥', rate: 7.24 },
  { code: 'INR', name: 'Indian Rupee', symbol: '₹', rate: 83.12 },
  { code: 'BTC', name: 'Bitcoin', symbol: '₿', rate: 0.000023 },
  { code: 'ETH', name: 'Ethereum', symbol: 'Ξ', rate: 0.00038 },
];

export const currencyService = {
  getCurrency: (code: string): Currency | undefined => {
    return SUPPORTED_CURRENCIES.find((c) => c.code === code);
  },

  getAllCurrencies: (): Currency[] => {
    return SUPPORTED_CURRENCIES;
  },

  getExchangeRate: (from: string, to: string): number => {
    const fromRate = EXCHANGE_RATES[from] || 1;
    const toRate = EXCHANGE_RATES[to] || 1;
    return toRate / fromRate;
  },

  convert: (amount: number, from: string, to: string): number => {
    if (from === to) return amount;
    const rate = currencyService.getExchangeRate(from, to);
    return amount * rate;
  },

  formatCurrency: (amount: number, currencyCode: string = BASE_CURRENCY): string => {
    const currency = currencyService.getCurrency(currencyCode);
    if (!currency) {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: currencyCode,
      }).format(amount);
    }

    // For crypto currencies, show more decimal places
    if (currencyCode === 'BTC' || currencyCode === 'ETH') {
      return `${currency.symbol}${amount.toFixed(8)}`;
    }

    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currencyCode,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
  },

  parseAmount: (amountString: string): number => {
    // Remove currency symbols and parse
    return parseFloat(amountString.replace(/[^0-9.-]+/g, '')) || 0;
  },
};


