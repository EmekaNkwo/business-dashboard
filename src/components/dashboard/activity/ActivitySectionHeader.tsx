'use client';

import { Filter, Maximize2, ChevronDown } from 'lucide-react';
import { bg, text, border, cn } from '@/lib/theme';

interface ActivitySectionHeaderProps {
  onFilterClick?: () => void;
  onExpandClick?: () => void;
}

export const ActivitySectionHeader: React.FC<ActivitySectionHeaderProps> = ({
  onFilterClick,
  onExpandClick,
}) => {
  return (
    <div className="flex items-center justify-between mb-4">
      <div>
        <h3 className={cn('text-xl font-semibold', text.primary)}>Activity</h3>
        <p className={cn('text-sm', text.secondary)}>Track your activity.</p>
      </div>
      <div className="flex items-center gap-3">
        <div className={cn(
          'flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer transition-colors',
          border.medium,
          bg.input,
          'hover:bg-gray-50 dark:hover:bg-gray-800'
        )}>
          <span className={cn('text-sm', text.label)}>Weekly</span>
          <ChevronDown className={cn('w-4 h-4', text.secondary)} />
        </div>
        <button
          onClick={onFilterClick}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          aria-label="Filter activities"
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

