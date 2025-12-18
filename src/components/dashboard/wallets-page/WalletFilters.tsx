'use client';

import { X } from 'lucide-react';
import { WalletType, WalletStatus } from './walletsData';

interface WalletFiltersProps {
  selectedTypes: WalletType[];
  selectedStatuses: WalletStatus[];
  onTypeToggle: (type: WalletType) => void;
  onStatusToggle: (status: WalletStatus) => void;
  onClear: () => void;
}

const walletTypes: { value: WalletType; label: string }[] = [
  { value: 'checking', label: 'Checking' },
  { value: 'savings', label: 'Savings' },
  { value: 'investment', label: 'Investment' },
  { value: 'credit', label: 'Credit Card' },
  { value: 'crypto', label: 'Crypto' },
  { value: 'business', label: 'Business' },
];

const walletStatuses: { value: WalletStatus; label: string }[] = [
  { value: 'active', label: 'Active' },
  { value: 'inactive', label: 'Inactive' },
  { value: 'frozen', label: 'Frozen' },
  { value: 'closed', label: 'Closed' },
];

export const WalletFilters: React.FC<WalletFiltersProps> = ({
  selectedTypes,
  selectedStatuses,
  onTypeToggle,
  onStatusToggle,
  onClear,
}) => {
  const hasActiveFilters = selectedTypes.length > 0 || selectedStatuses.length > 0;

  return (
    <div className="bg-white border-b border-gray-200 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-gray-900">Filters</h3>
          {hasActiveFilters && (
            <button
              onClick={onClear}
              className="text-xs text-gray-600 hover:text-gray-900 flex items-center gap-1"
            >
              <X className="w-3 h-3" />
              Clear all
            </button>
          )}
        </div>

        <div className="space-y-4">
          <div>
            <p className="text-xs font-medium text-gray-700 mb-2">Type</p>
            <div className="flex flex-wrap gap-2">
              {walletTypes.map((type) => (
                <button
                  key={type.value}
                  onClick={() => onTypeToggle(type.value)}
                  className={`
                    px-3 py-1.5 rounded-full text-xs font-medium transition-colors
                    ${
                      selectedTypes.includes(type.value)
                        ? 'bg-orange-500 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }
                  `}
                >
                  {type.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-medium text-gray-700 mb-2">Status</p>
            <div className="flex flex-wrap gap-2">
              {walletStatuses.map((status) => (
                <button
                  key={status.value}
                  onClick={() => onStatusToggle(status.value)}
                  className={`
                    px-3 py-1.5 rounded-full text-xs font-medium transition-colors
                    ${
                      selectedStatuses.includes(status.value)
                        ? 'bg-orange-500 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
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

