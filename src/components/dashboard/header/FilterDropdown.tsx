'use client';

import { Calendar, Tag, DollarSign } from 'lucide-react';
import { useState } from 'react';
import { BaseDropdown } from '../../ui/BaseDropdown';
import { Input } from '../../ui/Input';

export interface FilterOption {
  id: string;
  label: string;
  type: 'date' | 'category' | 'amount' | 'status';
  value?: string | number;
}

interface FilterDropdownProps {
  isOpen: boolean;
  onClose: () => void;
  onApply: (filters: FilterOption[]) => void;
  position?: 'left' | 'right';
}

export const FilterDropdown: React.FC<FilterDropdownProps> = ({
  isOpen,
  onClose,
  onApply,
  position = 'right',
}) => {
  const [filters, setFilters] = useState<FilterOption[]>([]);
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  const [selectedCategory, setSelectedCategory] = useState('');
  const [amountRange, setAmountRange] = useState({ min: '', max: '' });

  const categories = [
    'All Categories',
    'Income',
    'Expenses',
    'Investments',
    'Savings',
    'Transfers',
  ];

  const handleApply = () => {
    const appliedFilters: FilterOption[] = [];
    
    if (dateRange.start || dateRange.end) {
      appliedFilters.push({
        id: 'date',
        label: 'Date Range',
        type: 'date',
        value: `${dateRange.start} - ${dateRange.end}`,
      });
    }

    if (selectedCategory && selectedCategory !== 'All Categories') {
      appliedFilters.push({
        id: 'category',
        label: 'Category',
        type: 'category',
        value: selectedCategory,
      });
    }

    if (amountRange.min || amountRange.max) {
      appliedFilters.push({
        id: 'amount',
        label: 'Amount Range',
        type: 'amount',
        value: `${amountRange.min} - ${amountRange.max}`,
      });
    }

    setFilters(appliedFilters);
    onApply(appliedFilters);
    onClose();
  };

  const handleClear = () => {
    setDateRange({ start: '', end: '' });
    setSelectedCategory('');
    setAmountRange({ min: '', max: '' });
    setFilters([]);
    onApply([]);
  };

  return (
    <BaseDropdown
      isOpen={isOpen}
      onClose={onClose}
      title="Filters"
      width="lg"
      position={position}
      footer={
        <div className="flex items-center gap-2">
          <button
            onClick={handleClear}
            className="flex-1 px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
          >
            Clear
          </button>
          <button
            onClick={handleApply}
            className="flex-1 px-4 py-2 text-sm font-medium text-white bg-orange-500 rounded-lg hover:bg-orange-600 transition-colors"
          >
            Apply Filters
          </button>
        </div>
      }
    >
      <div className="p-4 space-y-4">
        {/* Date Range */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
            <Calendar className="w-4 h-4" />
            Date Range
          </label>
          <div className="grid grid-cols-2 gap-2">
            <Input
              type="date"
              value={dateRange.start}
              onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
              className="text-sm"
            />
            <Input
              type="date"
              value={dateRange.end}
              onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
              className="text-sm"
            />
          </div>
        </div>

        {/* Category */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
            <Tag className="w-4 h-4" />
            Category
          </label>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 focus:border-transparent"
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        {/* Amount Range */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
            <DollarSign className="w-4 h-4" />
            Amount Range
          </label>
          <div className="grid grid-cols-2 gap-2">
            <Input
              type="number"
              placeholder="Min"
              value={amountRange.min}
              onChange={(e) => setAmountRange({ ...amountRange, min: e.target.value })}
              className="text-sm"
            />
            <Input
              type="number"
              placeholder="Max"
              value={amountRange.max}
              onChange={(e) => setAmountRange({ ...amountRange, max: e.target.value })}
              className="text-sm"
            />
          </div>
        </div>
      </div>
    </BaseDropdown>
  );
};

