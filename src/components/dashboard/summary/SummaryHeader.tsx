'use client';

import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { bg, text, border, components, cn } from '@/lib/theme';

interface SummaryHeaderProps {
  onPeriodChange?: (period: string) => void;
}

export const SummaryHeader: React.FC<SummaryHeaderProps> = ({
  onPeriodChange,
}) => {
  const [selectedPeriod, setSelectedPeriod] = useState('Weekly');
  const [isOpen, setIsOpen] = useState(false);

  const periods = ['Weekly', 'Monthly', 'Quarterly', 'Yearly'];

  const handlePeriodSelect = (period: string) => {
    setSelectedPeriod(period);
    setIsOpen(false);
    onPeriodChange?.(period);
  };

  return (
    <div className="flex items-center justify-between">
      <div>
        <h3 className={cn('text-xl font-semibold', text.primary)}>Summary</h3>
        <p className={cn('text-sm', text.secondary)}>Track your performance.</p>
      </div>
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={cn(
            'flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer transition-colors',
            border.medium,
            bg.input,
            'hover:bg-gray-50 dark:hover:bg-gray-800'
          )}
        >
          <span className={cn('text-sm', text.label)}>{selectedPeriod}</span>
          <ChevronDown className={cn('w-4 h-4 transition-transform', text.secondary, isOpen && 'rotate-180')} />
        </button>
        {isOpen && (
          <div className={cn('absolute right-0 mt-2 w-32 rounded-lg shadow-lg z-10', bg.dropdown, border.default)}>
            {periods.map((period) => (
              <button
                key={period}
                onClick={() => handlePeriodSelect(period)}
                className={cn(
                  'w-full text-left px-3 py-2 text-sm first:rounded-t-lg last:rounded-b-lg transition-colors',
                  text.primary,
                  'hover:bg-gray-50 dark:hover:bg-gray-700',
                  selectedPeriod === period && 'bg-gray-50 dark:bg-gray-700 font-medium'
                )}
              >
                {period}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

