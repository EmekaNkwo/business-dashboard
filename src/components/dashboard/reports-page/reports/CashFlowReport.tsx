'use client';

import { Card } from '@/components/ui/Card';
import { CashFlowReport } from '@/lib/reports-service';
import { text, cn } from '@/lib/theme';
import { ArrowDownCircle, ArrowUpCircle, DollarSign, TrendingUp } from 'lucide-react';

interface CashFlowReportProps {
  report: CashFlowReport;
}

export const CashFlowReportView: React.FC<CashFlowReportProps> = ({ report }) => {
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
            <span className={cn('text-sm', text.secondary)}>Opening Balance</span>
            <DollarSign className="w-5 h-5 text-blue-500" />
          </div>
          <p className={cn('text-2xl font-bold', text.primary)}>{formatCurrency(report.openingBalance)}</p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            <span className={cn('text-sm', text.secondary)}>Total Inflow</span>
            <ArrowUpCircle className="w-5 h-5 text-green-500" />
          </div>
          <p className={cn('text-2xl font-bold text-green-600 dark:text-green-400', text.primary)}>
            {formatCurrency(report.totalInflow)}
          </p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            <span className={cn('text-sm', text.secondary)}>Total Outflow</span>
            <ArrowDownCircle className="w-5 h-5 text-red-500" />
          </div>
          <p className={cn('text-2xl font-bold text-red-600 dark:text-red-400', text.primary)}>
            {formatCurrency(report.totalOutflow)}
          </p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            <span className={cn('text-sm', text.secondary)}>Closing Balance</span>
            <TrendingUp className="w-5 h-5 text-orange-500" />
          </div>
          <p
            className={cn(
              'text-2xl font-bold',
              report.closingBalance >= report.openingBalance
                ? 'text-green-600 dark:text-green-400'
                : 'text-red-600 dark:text-red-400'
            )}
          >
            {formatCurrency(report.closingBalance)}
          </p>
        </Card>
      </div>

      {/* Cash Flow Summary */}
      <Card className="p-6">
        <h3 className={cn('text-lg font-semibold mb-4', text.primary)}>Cash Flow Summary</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <span className={cn('font-medium', text.primary)}>Net Cash Flow</span>
            <span
              className={cn(
                'text-xl font-bold',
                report.netFlow >= 0
                  ? 'text-green-600 dark:text-green-400'
                  : 'text-red-600 dark:text-red-400'
              )}
            >
              {formatCurrency(report.netFlow)}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className={cn('text-sm mb-1', text.secondary)}>Period</p>
              <p className={cn('font-medium', text.primary)}>{report.period}</p>
            </div>
            <div>
              <p className={cn('text-sm mb-1', text.secondary)}>Change</p>
              <p
                className={cn(
                  'font-medium',
                  report.netFlow >= 0
                    ? 'text-green-600 dark:text-green-400'
                    : 'text-red-600 dark:text-red-400'
                )}
              >
                {report.netFlow >= 0 ? '+' : ''}
                {formatCurrency(report.netFlow)} (
                {report.openingBalance !== 0
                  ? ((report.netFlow / Math.abs(report.openingBalance)) * 100).toFixed(2)
                  : '0.00'}
                %)
              </p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};


