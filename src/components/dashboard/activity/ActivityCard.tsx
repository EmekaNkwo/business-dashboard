'use client';

import { Card } from '../../ui/Card';
import { LineChart, Line, ResponsiveContainer, Tooltip } from 'recharts';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { text, cn } from '@/lib/theme';

interface ActivityCardProps {
  icon: React.ReactNode;
  title: string;
  value: string;
  trend: string;
  trendPositive: boolean;
  dark?: boolean;
  chartData?: Array<{ value: number }>;
}

const defaultChartData = [
  { value: 100 },
  { value: 120 },
  { value: 110 },
  { value: 140 },
  { value: 130 },
  { value: 150 },
  { value: 145 },
];

export const ActivityCard: React.FC<ActivityCardProps> = ({
  icon,
  title,
  value,
  trend,
  trendPositive,
  dark = false,
  chartData = defaultChartData,
}) => {
  return (
    <Card 
      className={`
        ${dark ? 'bg-gradient-to-br from-orange-900 to-orange-800 text-white border-orange-800' : ''} 
        transition-all duration-300 hover:shadow-lg active:scale-[0.98] sm:hover:scale-[1.02]
      `}
    >
      <div className="flex items-start justify-between mb-3 sm:mb-4">
        <div className={`
          p-2 sm:p-3 rounded-xl transition-transform duration-300 sm:hover:scale-110
          ${dark ? 'bg-orange-800/50 backdrop-blur-sm' : 'bg-orange-100 dark:bg-orange-900/30'}
        `}>
          {icon}
        </div>
        <div className="flex items-center gap-1">
          {trendPositive ? (
            <TrendingUp className={`w-4 h-4 ${trendPositive ? 'text-green-500' : 'text-red-500'}`} />
          ) : (
            <TrendingDown className={`w-4 h-4 ${trendPositive ? 'text-green-500' : 'text-red-500'}`} />
          )}
          <span className={cn(
            'text-sm font-semibold',
            dark 
              ? (trendPositive ? 'text-green-300' : 'text-red-300')
              : (trendPositive ? text.success : text.error)
          )}>
            {trend}
          </span>
        </div>
      </div>
      
      <p className={cn(
        'text-xs sm:text-sm font-medium mb-1 sm:mb-2',
        dark ? 'text-orange-200' : text.secondary
      )}>
        {title}
      </p>
      
      <p className={cn(
        'text-xl sm:text-2xl font-bold mb-3 sm:mb-4',
        dark ? 'text-white' : text.primary
      )}>
        {value}
      </p>
      
      <div className="h-12 sm:h-16 min-h-[48px] sm:min-h-[64px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
            <Tooltip 
              contentStyle={{ display: 'none' }}
              cursor={false}
            />
            <Line
              type="monotone"
              dataKey="value"
              stroke={dark ? '#fff' : '#f97316'}
              strokeWidth={2.5}
              dot={false}
              activeDot={{ r: 4, fill: dark ? '#fff' : '#f97316' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};

