'use client';

import { ReceiptCard } from './ReceiptCard';
import { Receipt } from '@/lib/receipts-service';
import { text, cn } from '@/lib/theme';

interface ReceiptsListProps {
  receipts: Receipt[];
  onView: (receipt: Receipt) => void;
  onEdit: (receipt: Receipt) => void;
  onDelete: (id: string) => void;
}

export const ReceiptsList: React.FC<ReceiptsListProps> = ({
  receipts,
  onView,
  onEdit,
  onDelete,
}) => {
  if (receipts.length === 0) {
    return (
      <div className="text-center py-12">
        <p className={cn('text-lg mb-2', text.secondary)}>No receipts found</p>
        <p className={cn('text-sm', text.tertiary)}>Upload your first receipt to get started</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {receipts.map((receipt) => (
        <ReceiptCard
          key={receipt.id}
          receipt={receipt}
          onView={onView}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};


