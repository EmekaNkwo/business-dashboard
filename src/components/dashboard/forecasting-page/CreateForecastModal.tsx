'use client';

import { useState, useEffect } from 'react';
import { BaseModal } from '@/components/ui/BaseModal';
import { Button } from '@/components/ui/Button';
import { useForecastingStore } from '@/store/forecastingStore';
import { Forecast } from '@/lib/forecasting-service';
import { TrendingUp, TrendingDown, DollarSign } from 'lucide-react';
import { text, cn } from '@/lib/theme';

interface CreateForecastModalProps {
  isOpen: boolean;
  onClose: () => void;
  type?: Forecast['type'];
}

export const CreateForecastModal: React.FC<CreateForecastModalProps> = ({
  isOpen,
  onClose,
  type: initialType,
}) => {
  const {
    createForecast,
    generateProjections,
    analyzeHistoricalTrend,
    loading,
  } = useForecastingStore();

  const [name, setName] = useState('');
  const [type, setType] = useState<Forecast['type']>(initialType || 'income');
  const [period, setPeriod] = useState<Forecast['period']>('monthly');
  const [startDate, setStartDate] = useState(() => {
    const date = new Date();
    date.setMonth(date.getMonth() + 1);
    return date.toISOString().split('T')[0];
  });
  const [endDate, setEndDate] = useState(() => {
    const date = new Date();
    date.setMonth(date.getMonth() + 13);
    return date.toISOString().split('T')[0];
  });
  const [baseAmount, setBaseAmount] = useState('');
  const [growthRate, setGrowthRate] = useState('0');
  const [historicalAnalysis, setHistoricalAnalysis] = useState<any>(null);

  useEffect(() => {
    if (isOpen && (type === 'income' || type === 'expense')) {
      analyzeHistoricalTrend(type).then(setHistoricalAnalysis);
    }
  }, [isOpen, type, analyzeHistoricalTrend]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseFloat(baseAmount);
    const rate = parseFloat(growthRate);

    if (isNaN(amount) || amount <= 0) {
      alert('Please enter a valid base amount');
      return;
    }

    const projections = await generateProjections(
      amount,
      rate,
      startDate,
      endDate,
      period
    );

    await createForecast({
      userId: 'default',
      name: name || `${type.charAt(0).toUpperCase() + type.slice(1)} Forecast - ${period}`,
      type,
      period,
      startDate,
      endDate,
      baseAmount: amount,
      growthRate: rate,
      projections,
    });

    onClose();
    // Reset form
    setName('');
    setBaseAmount('');
    setGrowthRate('0');
  };

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={onClose}
      title="Create Forecast"
      maxWidth="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {historicalAnalysis && (
          <div className={cn('p-4 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800')}>
            <p className={cn('text-sm font-medium mb-2', text.primary)}>Historical Analysis</p>
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div>
                <p className={cn('text-xs', text.tertiary)}>Average</p>
                <p className={cn('font-semibold', text.primary)}>
                  ${historicalAnalysis.average.toFixed(2)}
                </p>
              </div>
              <div>
                <p className={cn('text-xs', text.tertiary)}>Growth Rate</p>
                <p className={cn('font-semibold', text.primary)}>
                  {historicalAnalysis.growthRate.toFixed(2)}%
                </p>
              </div>
              <div>
                <p className={cn('text-xs', text.tertiary)}>Trend</p>
                <p className={cn('font-semibold', text.primary)}>
                  {historicalAnalysis.trend > 0 ? '↑ Increasing' : '↓ Decreasing'}
                </p>
              </div>
            </div>
          </div>
        )}

        <div>
          <label className={cn('block text-sm font-medium mb-2', text.label)}>
            Forecast Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter forecast name"
            className={cn(
              'w-full px-3 py-2 border rounded-lg',
              'bg-white dark:bg-gray-700',
              'border-gray-300 dark:border-gray-600',
              text.primary
            )}
          />
        </div>

        <div>
          <label className={cn('block text-sm font-medium mb-2', text.label)}>
            Type
          </label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value as Forecast['type'])}
            className={cn(
              'w-full px-3 py-2 border rounded-lg',
              'bg-white dark:bg-gray-700',
              'border-gray-300 dark:border-gray-600',
              text.primary
            )}
          >
            <option value="income">Income</option>
            <option value="expense">Expense</option>
            <option value="cash_flow">Cash Flow</option>
            <option value="budget">Budget</option>
          </select>
        </div>

        <div>
          <label className={cn('block text-sm font-medium mb-2', text.label)}>
            Period
          </label>
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value as Forecast['period'])}
            className={cn(
              'w-full px-3 py-2 border rounded-lg',
              'bg-white dark:bg-gray-700',
              'border-gray-300 dark:border-gray-600',
              text.primary
            )}
          >
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
            <option value="quarterly">Quarterly</option>
            <option value="yearly">Yearly</option>
          </select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={cn('block text-sm font-medium mb-2', text.label)}>
              Start Date
            </label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className={cn(
                'w-full px-3 py-2 border rounded-lg',
                'bg-white dark:bg-gray-700',
                'border-gray-300 dark:border-gray-600',
                text.primary
              )}
            />
          </div>
          <div>
            <label className={cn('block text-sm font-medium mb-2', text.label)}>
              End Date
            </label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className={cn(
                'w-full px-3 py-2 border rounded-lg',
                'bg-white dark:bg-gray-700',
                'border-gray-300 dark:border-gray-600',
                text.primary
              )}
            />
          </div>
        </div>

        <div>
          <label className={cn('block text-sm font-medium mb-2', text.label)}>
            Base Amount ($)
          </label>
          <input
            type="number"
            value={baseAmount}
            onChange={(e) => setBaseAmount(e.target.value)}
            placeholder={historicalAnalysis ? `Suggested: ${historicalAnalysis.average.toFixed(2)}` : '0.00'}
            step="0.01"
            min="0"
            required
            className={cn(
              'w-full px-3 py-2 border rounded-lg',
              'bg-white dark:bg-gray-700',
              'border-gray-300 dark:border-gray-600',
              text.primary
            )}
          />
        </div>

        <div>
          <label className={cn('block text-sm font-medium mb-2', text.label)}>
            Growth Rate (%)
          </label>
          <input
            type="number"
            value={growthRate}
            onChange={(e) => setGrowthRate(e.target.value)}
            placeholder={historicalAnalysis ? `Historical: ${historicalAnalysis.growthRate.toFixed(2)}%` : '0'}
            step="0.1"
            className={cn(
              'w-full px-3 py-2 border rounded-lg',
              'bg-white dark:bg-gray-700',
              'border-gray-300 dark:border-gray-600',
              text.primary
            )}
          />
        </div>

        <div className="flex items-center justify-end gap-3 pt-4 border-t" style={{ borderColor: 'var(--border)' }}>
          <Button variant="outline" onClick={onClose} type="button">
            Cancel
          </Button>
          <Button variant="primary" type="submit" disabled={loading}>
            {loading ? 'Creating...' : 'Create Forecast'}
          </Button>
        </div>
      </form>
    </BaseModal>
  );
};


