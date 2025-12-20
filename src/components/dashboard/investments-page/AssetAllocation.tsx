'use client';

import { Card } from '@/components/ui/Card';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { AssetAllocation as Allocation } from '@/lib/investments-service';
import { useThemeStore } from '@/store/themeStore';
import { text, cn } from '@/lib/theme';

interface AssetAllocationProps {
  allocation: Allocation[];
}

const COLORS = ['#f97316', '#3b82f6', '#10b981', '#8b5cf6', '#f59e0b', '#ec4899', '#06b6d4'];

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

export const AssetAllocation: React.FC<AssetAllocationProps> = ({ allocation }) => {
  const { theme } = useThemeStore();
  const isDark = theme === 'dark';

  if (allocation.length === 0) {
    return (
      <Card className="p-6 mb-6">
        <h3 className={cn('text-lg font-semibold mb-4', text.primary)}>Asset Allocation</h3>
        <p className={cn('text-sm text-center py-8', text.tertiary)}>No investments to display</p>
      </Card>
    );
  }

  const chartData = allocation.map((item, index) => ({
    ...item,
    color: COLORS[index % COLORS.length],
  }));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
      <Card className="p-6">
        <h3 className={cn('text-lg font-semibold mb-4', text.primary)}>Asset Allocation</h3>
        <div className="space-y-3">
          {allocation.map((item, index) => (
            <div key={item.type} className="flex items-center justify-between">
              <div className="flex items-center gap-3 flex-1">
                <div
                  className="w-4 h-4 rounded"
                  style={{ backgroundColor: COLORS[index % COLORS.length] }}
                />
                <span className={cn('text-sm font-medium', text.primary)}>{item.type}</span>
              </div>
              <div className="text-right">
                <p className={cn('text-sm font-semibold', text.primary)}>
                  {formatCurrency(item.value)}
                </p>
                <p className={cn('text-xs', text.tertiary)}>
                  {item.percentage.toFixed(1)}% • {item.count} {item.count === 1 ? 'asset' : 'assets'}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Card>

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
                label={(entry: any) => `${entry.type}: ${entry.percentage.toFixed(1)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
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
  );
};


