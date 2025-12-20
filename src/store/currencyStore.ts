import { create } from 'zustand';
import { Currency, currencyService } from '@/lib/currency-service';

interface CurrencyState {
  baseCurrency: string;
  displayCurrency: string;
  currencies: Currency[];
  exchangeRates: Record<string, number>;

  // Actions
  setBaseCurrency: (currency: string) => void;
  setDisplayCurrency: (currency: string) => void;
  convertAmount: (amount: number, from: string, to?: string) => number;
  formatAmount: (amount: number, currency?: string) => string;
  fetchCurrencies: () => Promise<void>;
}

const getStoredDisplayCurrency = (): string => {
  if (typeof window === 'undefined') return 'USD';
  return localStorage.getItem('displayCurrency') || 'USD';
};

export const useCurrencyStore = create<CurrencyState>((set, get) => ({
  baseCurrency: 'USD',
  displayCurrency: getStoredDisplayCurrency(),
  currencies: currencyService.getAllCurrencies(),
  exchangeRates: {},

  setBaseCurrency: (currency) => {
    set({ baseCurrency: currency });
  },

  setDisplayCurrency: (currency) => {
    set({ displayCurrency: currency });
    if (typeof window !== 'undefined') {
      localStorage.setItem('displayCurrency', currency);
    }
  },

  convertAmount: (amount, from, to) => {
    const targetCurrency = to || get().displayCurrency;
    if (from === targetCurrency) return amount;
    return currencyService.convert(amount, from, targetCurrency);
  },

  formatAmount: (amount, currency) => {
    const targetCurrency = currency || get().displayCurrency;
    return currencyService.formatCurrency(amount, targetCurrency);
  },

  fetchCurrencies: async () => {
    // In production, this would fetch live rates from an API
    const currencies = currencyService.getAllCurrencies();
    const rates: Record<string, number> = {};
    currencies.forEach((curr) => {
      rates[curr.code] = curr.rate;
    });
    set({ currencies, exchangeRates: rates });
  },
}));


