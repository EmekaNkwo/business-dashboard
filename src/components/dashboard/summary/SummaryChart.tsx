'use client';

import { Card } from '../../ui/Card';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { SummaryDataPoint } from './summaryData';
import { useThemeStore } from '@/store/themeStore';
import { text, cn } from '@/lib/theme';

interface SummaryChartProps {
  data: SummaryDataPoint[];
  showExpenses?: boolean;
  showSavings?: boolean;
}

export const SummaryChart: React.FC<SummaryChartProps> = ({
  data,
  showExpenses = false,
  showSavings = false,
}) => {
  const { theme } = useThemeStore();
  const isDark = theme === 'dark';
  const tickColor = isDark ? '#9ca3af' : '#6b7280';
  const tooltipBg = isDark ? '#1f2937' : '#ffffff';
  const tooltipBorder = isDark ? '#374151' : '#e5e7eb';
  const tooltipText = isDark ? '#f9fafb' : '#111827';

  if (!data || data.length === 0) {
    return (
      <Card>
        <div className="h-64 min-h-[256px] w-full flex items-center justify-center">
          <p className={cn('text-sm', text.tertiary)}>No chart data available</p>
        </div>
      </Card>
    );
  }

  return (
    <Card>
      <div className="h-48 sm:h-56 md:h-64 min-h-[192px] sm:min-h-[224px] md:min-h-[256px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 5, left: -10, bottom: 5 }}>
            <XAxis
              dataKey="name"
              tick={{ fontSize: 12, fill: tickColor }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 12, fill: tickColor }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: tooltipBg,
                border: `1px solid ${tooltipBorder}`,
                borderRadius: '8px',
                padding: '8px 12px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                color: tooltipText,
              }}
            />
            <Legend
              wrapperStyle={{ paddingTop: '20px' }}
              iconType="circle"
            />
            <Bar
              dataKey="income"
              fill="#f97316"
              radius={[4, 4, 0, 0]}
              name="Income"
            />
            <Bar
              dataKey="paid"
              fill="#e5e7eb"
              radius={[4, 4, 0, 0]}
              name="Paid"
            />
            {showExpenses && (
              <Bar
                dataKey="expenses"
                fill="#ef4444"
                radius={[4, 4, 0, 0]}
                name="Expenses"
              />
            )}
            {showSavings && (
              <Bar
                dataKey="savings"
                fill="#10b981"
                radius={[4, 4, 0, 0]}
                name="Savings"
              />
            )}
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};

