'use client';

import { Filter, Maximize2 } from 'lucide-react';
import { text, cn } from '@/lib/theme';

interface TransactionHeaderProps {
  onFilterClick?: () => void;
  onExpandClick?: () => void;
}

export const TransactionHeader: React.FC<TransactionHeaderProps> = ({
  onFilterClick,
  onExpandClick,
}) => {
  return (
    <div className="flex items-center justify-between mb-4">
      <div>
        <h3 className={cn('text-xl font-semibold', text.primary)}>Transactions history</h3>
        <p className={cn('text-sm', text.secondary)}>Track your history.</p>
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={onFilterClick}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          aria-label="Filter transactions"
        >
          <Filter className={cn('w-5 h-5', text.secondary, 'hover:text-gray-900 dark:hover:text-white')} />
        </button>
        <button
          onClick={onExpandClick}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          aria-label="Expand section"
        >
          <Maximize2 className={cn('w-5 h-5', text.secondary, 'hover:text-gray-900 dark:hover:text-white')} />
        </button>
      </div>
    </div>
  );
};

