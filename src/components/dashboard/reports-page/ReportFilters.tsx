'use client';

import { Card } from '@/components/ui/Card';
import { X, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Wallet } from '@/components/dashboard/wallets-page/walletsData';
import { text, border, bg, cn } from '@/lib/theme';

interface ReportFiltersProps {
  dateRange: { start: string; end: string };
  wallets: Wallet[];
  categories: string[];
  selectedWallets: string[];
  selectedCategories: string[];
  selectedTypes: ('income' | 'expense')[];
  selectedStatuses: string[];
  onDateRangeChange: (start: string, end: string) => void;
  onWalletToggle: (walletId: string) => void;
  onCategoryToggle: (category: string) => void;
  onTypeToggle: (type: 'income' | 'expense') => void;
  onStatusToggle: (status: string) => void;
  onClear: () => void;
  onApply: () => void;
}

const transactionStatuses = ['Completed', 'Pending', 'Disciplined', 'Failed', 'Processing'];
const transactionTypes: ('income' | 'expense')[] = ['income', 'expense'];

export const ReportFilters: React.FC<ReportFiltersProps> = ({
  dateRange,
  wallets,
  categories,
  selectedWallets,
  selectedCategories,
  selectedTypes,
  selectedStatuses,
  onDateRangeChange,
  onWalletToggle,
  onCategoryToggle,
  onTypeToggle,
  onStatusToggle,
  onClear,
  onApply,
}) => {
  const hasActiveFilters =
    selectedWallets.length > 0 ||
    selectedCategories.length > 0 ||
    selectedTypes.length > 0 ||
    selectedStatuses.length > 0;

  return (
    <Card className="p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className={cn('text-lg font-semibold', text.primary)}>Report Filters</h3>
        {hasActiveFilters && (
          <button
            onClick={onClear}
            className={cn('text-sm flex items-center gap-1', text.secondary, 'hover:text-gray-900 dark:hover:text-white')}
          >
            <X className="w-4 h-4" />
            Clear all
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Date Range */}
        <div>
          <label className={cn('block text-sm font-medium mb-2', text.label)}>
            <Calendar className="w-4 h-4 inline mr-1" />
            Date Range
          </label>
          <div className="grid grid-cols-2 gap-2">
            <Input
              type="date"
              value={dateRange.start}
              onChange={(e) => onDateRangeChange(e.target.value, dateRange.end)}
            />
            <Input
              type="date"
              value={dateRange.end}
              onChange={(e) => onDateRangeChange(dateRange.start, e.target.value)}
            />
          </div>
        </div>

        {/* Wallets */}
        <div>
          <label className={cn('block text-sm font-medium mb-2', text.label)}>Wallets</label>
          <div className="max-h-32 overflow-y-auto space-y-2">
            {wallets.map((wallet) => (
              <label
                key={wallet.id}
                className="flex items-center gap-2 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={selectedWallets.includes(wallet.id)}
                  onChange={() => onWalletToggle(wallet.id)}
                  className="rounded border-gray-300 text-orange-500 focus:ring-orange-500"
                />
                <span className={cn('text-sm', text.secondary)}>{wallet.name}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Categories */}
        <div>
          <label className={cn('block text-sm font-medium mb-2', text.label)}>Categories</label>
          <div className="max-h-32 overflow-y-auto space-y-2">
            {categories.map((category) => (
              <label
                key={category}
                className="flex items-center gap-2 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(category)}
                  onChange={() => onCategoryToggle(category)}
                  className="rounded border-gray-300 text-orange-500 focus:ring-orange-500"
                />
                <span className={cn('text-sm', text.secondary)}>{category}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Types */}
        <div>
          <label className={cn('block text-sm font-medium mb-2', text.label)}>Transaction Types</label>
          <div className="space-y-2">
            {transactionTypes.map((type) => (
              <label
                key={type}
                className="flex items-center gap-2 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={selectedTypes.includes(type)}
                  onChange={() => onTypeToggle(type)}
                  className="rounded border-gray-300 text-orange-500 focus:ring-orange-500"
                />
                <span className={cn('text-sm capitalize', text.secondary)}>{type}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Statuses */}
        <div>
          <label className={cn('block text-sm font-medium mb-2', text.label)}>Status</label>
          <div className="space-y-2">
            {transactionStatuses.map((status) => (
              <label
                key={status}
                className="flex items-center gap-2 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={selectedStatuses.includes(status)}
                  onChange={() => onStatusToggle(status)}
                  className="rounded border-gray-300 text-orange-500 focus:ring-orange-500"
                />
                <span className={cn('text-sm', text.secondary)}>{status}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-end gap-3 mt-6 pt-4 border-t" style={{ borderColor: 'var(--border)' }}>
        <Button variant="outline" onClick={onClear}>
          Clear
        </Button>
        <Button variant="primary" onClick={onApply}>
          Apply Filters
        </Button>
      </div>
    </Card>
  );
};


