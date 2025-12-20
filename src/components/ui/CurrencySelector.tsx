'use client';

import { Currency, currencyService } from '@/lib/currency-service';
import { useCurrencyStore } from '@/store/currencyStore';
import { text, cn } from '@/lib/theme';

interface CurrencySelectorProps {
  value: string;
  onChange: (currency: string) => void;
  className?: string;
}

export const CurrencySelector: React.FC<CurrencySelectorProps> = ({
  value,
  onChange,
  className,
}) => {
  const currencies = currencyService.getAllCurrencies();

  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={cn(
        'px-3 py-2 rounded-lg border',
        'bg-white dark:bg-gray-700',
        'border-gray-300 dark:border-gray-600',
        text.primary,
        className
      )}
    >
      {currencies.map((currency) => (
        <option key={currency.code} value={currency.code}>
          {currency.code} - {currency.name} ({currency.symbol})
        </option>
      ))}
    </select>
  );
};


