'use client';

import { Card } from '@/components/ui/Card';
import { ProfitLossReport } from '@/lib/reports-service';
import { text, cn } from '@/lib/theme';
import { DollarSign, TrendingUp, TrendingDown, Percent } from 'lucide-react';

interface ProfitLossReportProps {
  report: ProfitLossReport;
}

export const ProfitLossReportView: React.FC<ProfitLossReportProps> = ({ report }) => {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
    }).format(value);
  };

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            <span className={cn('text-sm', text.secondary)}>Revenue</span>
            <DollarSign className="w-5 h-5 text-green-500" />
          </div>
          <p className={cn('text-2xl font-bold text-green-600 dark:text-green-400', text.primary)}>
            {formatCurrency(report.revenue)}
          </p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            <span className={cn('text-sm', text.secondary)}>Expenses</span>
            <TrendingDown className="w-5 h-5 text-red-500" />
          </div>
          <p className={cn('text-2xl font-bold text-red-600 dark:text-red-400', text.primary)}>
            {formatCurrency(report.expenses)}
          </p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            <span className={cn('text-sm', text.secondary)}>Profit/Loss</span>
            <TrendingUp className="w-5 h-5 text-orange-500" />
          </div>
          <p
            className={cn(
              'text-2xl font-bold',
              report.profit >= 0
                ? 'text-green-600 dark:text-green-400'
                : 'text-red-600 dark:text-red-400'
            )}
          >
            {formatCurrency(report.profit)}
          </p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            <span className={cn('text-sm', text.secondary)}>Profit Margin</span>
            <Percent className="w-5 h-5 text-blue-500" />
          </div>
          <p
            className={cn(
              'text-2xl font-bold',
              report.profitMargin >= 0
                ? 'text-green-600 dark:text-green-400'
                : 'text-red-600 dark:text-red-400'
            )}
          >
            {report.profitMargin.toFixed(2)}%
          </p>
        </Card>
      </div>

      {/* Detailed Breakdown */}
      <Card className="p-6">
        <h3 className={cn('text-lg font-semibold mb-4', text.primary)}>Profit & Loss Statement</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 border-b" style={{ borderColor: 'var(--border)' }}>
            <span className={cn('font-medium', text.primary)}>Total Revenue</span>
            <span className={cn('text-lg font-semibold text-green-600 dark:text-green-400', text.primary)}>
              {formatCurrency(report.revenue)}
            </span>
          </div>
          <div className="flex items-center justify-between p-4 border-b" style={{ borderColor: 'var(--border)' }}>
            <span className={cn('font-medium', text.primary)}>Total Expenses</span>
            <span className={cn('text-lg font-semibold text-red-600 dark:text-red-400', text.primary)}>
              {formatCurrency(report.expenses)}
            </span>
          </div>
          <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <span className={cn('font-semibold text-lg', text.primary)}>Net Profit/Loss</span>
            <span
              className={cn(
                'text-xl font-bold',
                report.profit >= 0
                  ? 'text-green-600 dark:text-green-400'
                  : 'text-red-600 dark:text-red-400'
              )}
            >
              {formatCurrency(report.profit)}
            </span>
          </div>
          <div className="mt-4 p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
            <div className="flex items-center justify-between">
              <span className={cn('text-sm font-medium', text.secondary)}>Profit Margin</span>
              <span
                className={cn(
                  'text-lg font-semibold',
                  report.profitMargin >= 0
                    ? 'text-green-600 dark:text-green-400'
                    : 'text-red-600 dark:text-red-400'
                )}
              >
                {report.profitMargin.toFixed(2)}%
              </span>
            </div>
            <p className={cn('text-xs mt-1', text.tertiary)}>
              {report.profitMargin >= 0
                ? 'Your business is profitable'
                : 'Your expenses exceed revenue'}
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};


