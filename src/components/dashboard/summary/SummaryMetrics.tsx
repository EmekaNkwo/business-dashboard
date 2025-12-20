'use client';

import { Card } from '../../ui/Card';
import { ArrowUp, ArrowDown } from 'lucide-react';
import { SummaryMetric } from './summaryData';
import { bg, text, border, gradients, cn } from '@/lib/theme';

interface SummaryMetricsProps {
  metrics: SummaryMetric[];
}

export const SummaryMetrics: React.FC<SummaryMetricsProps> = ({ metrics }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {metrics.map((metric, index) => (
        <div key={index} className={cn(
          'bg-gradient-to-br rounded-lg p-3 sm:p-4 hover:shadow-md transition-shadow',
          gradients.gray,
          border.default
        )}>
          <div className="flex items-center justify-between mb-2 sm:mb-3">
            <span className={cn('text-xs sm:text-sm', text.secondary)}>{metric.label}</span>
            {metric.trendPositive ? (
              <ArrowUp className="w-3 h-3 sm:w-4 sm:h-4 text-green-500" />
            ) : (
              <ArrowDown className="w-3 h-3 sm:w-4 sm:h-4 text-red-500" />
            )}
          </div>
          <p className={cn('text-xl sm:text-2xl font-bold mb-1', text.primary)}>{metric.value}</p>
          <div className="flex items-center gap-1">
            <span
              className={cn('text-xs font-medium', metric.trendPositive ? text.success : text.error)}
            >
              {metric.trendPositive ? '+' : ''}
              {metric.trend}%
            </span>
            <span className={cn('text-xs', text.tertiary)}>vs previous</span>
          </div>
        </div>
      ))}
    </div>
  );
};

