'use client';

import { useCurrencyStore } from '@/store/currencyStore';
import { currencyService } from '@/lib/currency-service';

interface CurrencyDisplayProps {
  amount: number;
  currency?: string;
  showSymbol?: boolean;
  className?: string;
}

export const CurrencyDisplay: React.FC<CurrencyDisplayProps> = ({
  amount,
  currency,
  showSymbol = true,
  className,
}) => {
  const { formatAmount, displayCurrency } = useCurrencyStore();
  const targetCurrency = currency || displayCurrency;
  const formatted = formatAmount(amount, targetCurrency);

  return <span className={className}>{formatted}</span>;
};


