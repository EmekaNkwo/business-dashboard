'use client';

import { Plus, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { text, cn } from '@/lib/theme';

interface InvestmentsHeaderProps {
  onAddClick: () => void;
  totalCount: number;
}

export const InvestmentsHeader: React.FC<InvestmentsHeaderProps> = ({
  onAddClick,
  totalCount,
}) => {
  return (
    <div className="flex items-center justify-between mb-6">
      <div>
        <h1 className={cn('text-3xl font-bold', text.primary)}>Investment Portfolio</h1>
        <p className={cn('text-sm mt-1', text.secondary)}>
          Track and manage your investment portfolio
        </p>
      </div>
      <Button
        variant="primary"
        icon={<Plus className="w-4 h-4" />}
        onClick={onAddClick}
      >
        Add Investment
      </Button>
    </div>
  );
};


