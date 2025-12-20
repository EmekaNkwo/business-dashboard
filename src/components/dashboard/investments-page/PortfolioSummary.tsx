'use client';

import { Card } from '@/components/ui/Card';
import { TrendingUp, TrendingDown, DollarSign, PieChart } from 'lucide-react';
import { type PortfolioSummary as Summary } from '@/store/investmentsStore';
import { text, cn } from '@/lib/theme';

interface PortfolioSummaryProps {
  summary: Summary | null;
}

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
};

export const PortfolioSummary: React.FC<PortfolioSummaryProps> = ({ summary }) => {
  if (!summary) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {[1, 2, 3, 4].map((i) => (
          <Card key={i} className="p-6">
            <div className="h-20 bg-gray-100 dark:bg-gray-700 animate-pulse rounded" />
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      <Card className="p-6">
        <div className="flex items-center justify-between mb-2">
          <span className={cn('text-sm', text.secondary)}>Total Value</span>
          <DollarSign className="w-5 h-5 text-blue-500" />
        </div>
        <p className={cn('text-2xl font-bold', text.primary)}>{formatCurrency(summary.totalValue)}</p>
        <p className={cn('text-xs mt-1', text.tertiary)}>{summary.count} investments</p>
      </Card>

      <Card className="p-6">
        <div className="flex items-center justify-between mb-2">
          <span className={cn('text-sm', text.secondary)}>Total Cost</span>
          <PieChart className="w-5 h-5 text-gray-500" />
        </div>
        <p className={cn('text-2xl font-bold', text.primary)}>{formatCurrency(summary.totalCost)}</p>
        <p className={cn('text-xs mt-1', text.tertiary)}>Initial investment</p>
      </Card>

      <Card className="p-6">
        <div className="flex items-center justify-between mb-2">
          <span className={cn('text-sm', text.secondary)}>Gain/Loss</span>
          {summary.totalGainLoss >= 0 ? (
            <TrendingUp className="w-5 h-5 text-green-500" />
          ) : (
            <TrendingDown className="w-5 h-5 text-red-500" />
          )}
        </div>
        <p
          className={cn(
            'text-2xl font-bold',
            summary.totalGainLoss >= 0
              ? 'text-green-600 dark:text-green-400'
              : 'text-red-600 dark:text-red-400'
          )}
        >
          {formatCurrency(summary.totalGainLoss)}
        </p>
        <p
          className={cn(
            'text-xs mt-1',
            summary.totalGainLossPercent >= 0
              ? 'text-green-600 dark:text-green-400'
              : 'text-red-600 dark:text-red-400'
          )}
        >
          {summary.totalGainLossPercent >= 0 ? '+' : ''}
          {summary.totalGainLossPercent.toFixed(2)}%
        </p>
      </Card>

      <Card className="p-6">
        <div className="flex items-center justify-between mb-2">
          <span className={cn('text-sm', text.secondary)}>Return</span>
          <TrendingUp className="w-5 h-5 text-orange-500" />
        </div>
        <p
          className={cn(
            'text-2xl font-bold',
            summary.totalGainLossPercent >= 0
              ? 'text-green-600 dark:text-green-400'
              : 'text-red-600 dark:text-red-400'
          )}
        >
          {summary.totalGainLossPercent >= 0 ? '+' : ''}
          {summary.totalGainLossPercent.toFixed(2)}%
        </p>
        <p className={cn('text-xs mt-1', text.tertiary)}>Total return</p>
      </Card>
    </div>
  );
};


