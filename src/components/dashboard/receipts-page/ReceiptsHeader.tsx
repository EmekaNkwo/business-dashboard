'use client';

import { Upload, Search, Filter } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { text, cn } from '@/lib/theme';

interface ReceiptsHeaderProps {
  searchQuery: string;
  onSearch: (query: string) => void;
  onUploadClick: () => void;
  onFilterClick?: () => void;
  totalCount: number;
  filteredCount: number;
}

export const ReceiptsHeader: React.FC<ReceiptsHeaderProps> = ({
  searchQuery,
  onSearch,
  onUploadClick,
  onFilterClick,
  totalCount,
  filteredCount,
}) => {
  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className={cn('text-3xl font-bold', text.primary)}>Receipt Management</h1>
          <p className={cn('text-sm mt-1', text.secondary)}>
            Upload, organize, and manage your receipts
          </p>
        </div>
        <Button
          variant="primary"
          icon={<Upload className="w-4 h-4" />}
          onClick={onUploadClick}
        >
          Upload Receipt
        </Button>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex-1 relative">
          <Search className={cn('absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5', text.muted)} />
          <Input
            type="text"
            placeholder="Search receipts by name, merchant, or description..."
            value={searchQuery}
            onChange={(e) => onSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        {onFilterClick && (
          <Button
            variant="outline"
            icon={<Filter className="w-4 h-4" />}
            onClick={onFilterClick}
          >
            Filters
          </Button>
        )}
      </div>

      <div className="mt-4">
        <p className={cn('text-sm', text.secondary)}>
          Showing {filteredCount} of {totalCount} receipts
        </p>
      </div>
    </div>
  );
};


