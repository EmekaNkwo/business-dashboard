'use client';

import { Forecast } from '@/lib/forecasting-service';
import { ForecastChart } from './ForecastChart';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Trash2, TrendingUp, TrendingDown, DollarSign, BarChart3 } from 'lucide-react';
import { text, cn, bg } from '@/lib/theme';
import { currencyService } from '@/lib/currency-service';

interface ForecastsListProps {
  forecasts: Forecast[];
  onDelete?: (id: string) => void;
}

const getTypeIcon = (type: Forecast['type']) => {
  switch (type) {
    case 'income':
      return <TrendingUp className="w-5 h-5 text-green-600 dark:text-green-400" />;
    case 'expense':
      return <TrendingDown className="w-5 h-5 text-red-600 dark:text-red-400" />;
    case 'cash_flow':
      return <BarChart3 className="w-5 h-5 text-blue-600 dark:text-blue-400" />;
    default:
      return <DollarSign className="w-5 h-5 text-orange-600 dark:text-orange-400" />;
  }
};

const getTypeColor = (type: Forecast['type']) => {
  switch (type) {
    case 'income':
      return 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400';
    case 'expense':
      return 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400';
    case 'cash_flow':
      return 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400';
    default:
      return 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400';
  }
};

export const ForecastsList: React.FC<ForecastsListProps> = ({
  forecasts,
  onDelete,
}) => {
  if (forecasts.length === 0) {
    return (
      <div className="text-center py-12">
        <p className={cn('text-sm', text.secondary)}>No forecasts created yet</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {forecasts.map((forecast) => {
        const totalProjected = forecast.projections.reduce((sum, p) => sum + p.amount, 0);
        const finalAmount = forecast.projections[forecast.projections.length - 1]?.amount || 0;

        return (
          <Card key={forecast.id} className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                {getTypeIcon(forecast.type)}
                <div>
                  <h3 className={cn('text-lg font-semibold', text.primary)}>
                    {forecast.name}
                  </h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={cn('text-xs px-2 py-0.5 rounded', getTypeColor(forecast.type))}>
                      {forecast.type}
                    </span>
                    <span className={cn('text-xs', text.tertiary)}>
                      {forecast.period}
                    </span>
                  </div>
                </div>
              </div>
              {onDelete && (
                <Button
                  variant="ghost"
                  icon={<Trash2 className="w-4 h-4" />}
                  onClick={() => onDelete(forecast.id)}
                />
              )}
            </div>

            <div className="grid grid-cols-3 gap-4 mb-4">
              <div>
                <p className={cn('text-xs', text.tertiary)}>Base Amount</p>
                <p className={cn('text-sm font-semibold', text.primary)}>
                  {currencyService.formatCurrency(forecast.baseAmount)}
                </p>
              </div>
              <div>
                <p className={cn('text-xs', text.tertiary)}>Growth Rate</p>
                <p className={cn('text-sm font-semibold', text.primary)}>
                  {forecast.growthRate.toFixed(2)}%
                </p>
              </div>
              <div>
                <p className={cn('text-xs', text.tertiary)}>Total Projected</p>
                <p className={cn('text-sm font-semibold', text.primary)}>
                  {currencyService.formatCurrency(totalProjected)}
                </p>
              </div>
            </div>

            <ForecastChart forecast={forecast} showCumulative={forecast.type === 'cash_flow'} />
          </Card>
        );
      })}
    </div>
  );
};

