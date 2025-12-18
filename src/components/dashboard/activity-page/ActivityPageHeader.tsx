'use client';

import { ArrowLeft, Search, Filter } from 'lucide-react';
import Link from 'next/link';

interface ActivityPageHeaderProps {
  onSearch?: (query: string) => void;
  onFilterClick?: () => void;
}

export const ActivityPageHeader: React.FC<ActivityPageHeaderProps> = ({
  onSearch,
  onFilterClick,
}) => {
  return (
    <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Activity</h1>
              <p className="text-sm text-gray-600">View all your financial activities</p>
            </div>
          </div>
          <button
            onClick={onFilterClick}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label="Filter activities"
          >
            <Filter className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search activities..."
            onChange={(e) => onSearch?.(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
          />
        </div>
      </div>
    </div>
  );
};

