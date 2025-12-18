'use client';

import { X } from 'lucide-react';
import { ActivityType, ActivityStatus } from './activityPageData';

interface ActivityFiltersProps {
  selectedTypes: ActivityType[];
  selectedStatuses: ActivityStatus[];
  onTypeToggle: (type: ActivityType) => void;
  onStatusToggle: (status: ActivityStatus) => void;
  onClear: () => void;
}

const activityTypes: { value: ActivityType; label: string }[] = [
  { value: 'income', label: 'Income' },
  { value: 'expense', label: 'Expense' },
  { value: 'investment', label: 'Investment' },
  { value: 'payment', label: 'Payment' },
  { value: 'transfer', label: 'Transfer' },
  { value: 'subscription', label: 'Subscription' },
];

const activityStatuses: { value: ActivityStatus; label: string }[] = [
  { value: 'completed', label: 'Completed' },
  { value: 'pending', label: 'Pending' },
  { value: 'processing', label: 'Processing' },
  { value: 'failed', label: 'Failed' },
];

export const ActivityFilters: React.FC<ActivityFiltersProps> = ({
  selectedTypes,
  selectedStatuses,
  onTypeToggle,
  onStatusToggle,
  onClear,
}) => {
  const hasActiveFilters = selectedTypes.length > 0 || selectedStatuses.length > 0;

  return (
    <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Filters</h3>
          {hasActiveFilters && (
            <button
              onClick={onClear}
              className="text-xs text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white flex items-center gap-1"
            >
              <X className="w-3 h-3" />
              Clear all
            </button>
          )}
        </div>

        <div className="space-y-4">
          <div>
            <p className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-2">Type</p>
            <div className="flex flex-wrap gap-2">
              {activityTypes.map((type) => (
                <button
                  key={type.value}
                  onClick={() => onTypeToggle(type.value)}
                  className={`
                    px-3 py-1.5 rounded-full text-xs font-medium transition-colors
                    ${
                      selectedTypes.includes(type.value)
                        ? 'bg-orange-500 text-white'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                    }
                  `}
                >
                  {type.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-2">Status</p>
            <div className="flex flex-wrap gap-2">
              {activityStatuses.map((status) => (
                <button
                  key={status.value}
                  onClick={() => onStatusToggle(status.value)}
                  className={`
                    px-3 py-1.5 rounded-full text-xs font-medium transition-colors
                    ${
                      selectedStatuses.includes(status.value)
                        ? 'bg-orange-500 text-white'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                    }
                  `}
                >
                  {status.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

