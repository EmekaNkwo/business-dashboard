'use client';

import { Card } from '@/components/ui/Card';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, Legend, CartesianGrid } from 'recharts';
import { IncomeExpenseReport } from '@/lib/reports-service';
import { useThemeStore } from '@/store/themeStore';
import { text, cn } from '@/lib/theme';
import { TrendingUp, TrendingDown, DollarSign } from 'lucide-react';

interface IncomeExpenseReportProps {
  report: IncomeExpenseReport;
}

export const IncomeExpenseReportView: React.FC<IncomeExpenseReportProps> = ({ report }) => {
  const { theme } = useThemeStore();
  const isDark = theme === 'dark';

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
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            <span className={cn('text-sm', text.secondary)}>Total Income</span>
            <TrendingUp className="w-5 h-5 text-green-500" />
          </div>
          <p className={cn('text-2xl font-bold', text.primary)}>{formatCurrency(report.totalIncome)}</p>
          <p className={cn('text-xs mt-1', text.tertiary)}>{report.incomeCount} transactions</p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            <span className={cn('text-sm', text.secondary)}>Total Expenses</span>
            <TrendingDown className="w-5 h-5 text-red-500" />
          </div>
          <p className={cn('text-2xl font-bold', text.primary)}>{formatCurrency(report.totalExpenses)}</p>
          <p className={cn('text-xs mt-1', text.tertiary)}>{report.expenseCount} transactions</p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            <span className={cn('text-sm', text.secondary)}>Net Amount</span>
            <DollarSign className="w-5 h-5 text-orange-500" />
          </div>
          <p
            className={cn(
              'text-2xl font-bold',
              report.netAmount >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
            )}
          >
            {formatCurrency(report.netAmount)}
          </p>
          <p className={cn('text-xs mt-1', text.tertiary)}>
            {report.netAmount >= 0 ? 'Profit' : 'Loss'}
          </p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            <span className={cn('text-sm', text.secondary)}>Total Transactions</span>
          </div>
          <p className={cn('text-2xl font-bold', text.primary)}>
            {report.incomeCount + report.expenseCount}
          </p>
          <p className={cn('text-xs mt-1', text.tertiary)}>All transactions</p>
        </Card>
      </div>

      {/* Chart */}
      <Card className="p-6">
        <h3 className={cn('text-lg font-semibold mb-4', text.primary)}>Income vs Expenses Over Time</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={report.data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#374151' : '#e5e7eb'} />
              <XAxis
                dataKey="date"
                tick={{ fill: isDark ? '#9ca3af' : '#6b7280', fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: isDark ? '#9ca3af' : '#6b7280', fontSize: 12 }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(value) => `$${value.toLocaleString()}`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: isDark ? '#1f2937' : 'white',
                  border: `1px solid ${isDark ? '#4b5563' : '#e5e7eb'}`,
                  borderRadius: '8px',
                }}
                formatter={(value: number | undefined) => formatCurrency(value || 0)}
              />
              <Legend />
              <Bar dataKey="income" fill="#10b981" name="Income" radius={[4, 4, 0, 0]} />
              <Bar dataKey="expenses" fill="#ef4444" name="Expenses" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
};

