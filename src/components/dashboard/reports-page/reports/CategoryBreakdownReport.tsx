'use client';

import { Card } from '@/components/ui/Card';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { CategoryBreakdown } from '@/lib/reports-service';
import { useThemeStore } from '@/store/themeStore';
import { text, cn } from '@/lib/theme';

interface CategoryBreakdownReportProps {
  report: CategoryBreakdown[];
}

const COLORS = ['#f97316', '#3b82f6', '#10b981', '#ef4444', '#8b5cf6', '#f59e0b', '#ec4899', '#06b6d4'];

export const CategoryBreakdownReportView: React.FC<CategoryBreakdownReportProps> = ({ report }) => {
  const { theme } = useThemeStore();
  const isDark = theme === 'dark';

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
    }).format(value);
  };

  const chartData = report.map((item, index) => ({
    ...item,
    color: COLORS[index % COLORS.length],
  }));

  return (
    <div className="space-y-6">
      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="p-6">
          <h3 className={cn('text-lg font-semibold mb-4', text.primary)}>Category Breakdown</h3>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {report.map((item, index) => (
              <div key={item.category} className="flex items-center justify-between">
                <div className="flex items-center gap-3 flex-1">
                  <div
                    className="w-4 h-4 rounded"
                    style={{ backgroundColor: COLORS[index % COLORS.length] }}
                  />
                  <span className={cn('text-sm font-medium', text.primary)}>{item.category}</span>
                </div>
                <div className="text-right">
                  <p className={cn('text-sm font-semibold', text.primary)}>
                    {formatCurrency(item.amount)}
                  </p>
                  <p className={cn('text-xs', text.tertiary)}>
                    {item.percentage.toFixed(1)}% • {item.count} transactions
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Pie Chart */}
        <Card className="p-6">
          <h3 className={cn('text-lg font-semibold mb-4', text.primary)}>Visual Breakdown</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry: any) => `${entry.category}: ${entry.percentage.toFixed(1)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="amount"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: isDark ? '#1f2937' : 'white',
                    border: `1px solid ${isDark ? '#4b5563' : '#e5e7eb'}`,
                    borderRadius: '8px',
                  }}
                  formatter={(value: number | undefined) => formatCurrency(value || 0)}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  );
};

