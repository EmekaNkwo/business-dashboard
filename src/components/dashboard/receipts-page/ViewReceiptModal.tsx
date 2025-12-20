'use client';

import { BaseModal } from '@/components/ui/BaseModal';
import { Receipt } from '@/lib/receipts-service';
import { text, cn } from '@/lib/theme';
import { Calendar, DollarSign, Building2, Tag, FileText, Download } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface ViewReceiptModalProps {
  isOpen: boolean;
  onClose: () => void;
  receipt: Receipt | null;
}

export const ViewReceiptModal: React.FC<ViewReceiptModalProps> = ({
  isOpen,
  onClose,
  receipt,
}) => {
  if (!receipt) return null;

  const receiptUrl = `/api/receipts/${receipt.id}`;
  const isImage = receipt.mimeType?.startsWith('image/');

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={onClose}
      title={receipt.fileName}
      maxWidth="2xl"
    >
      <div className="space-y-6">
        {/* Receipt Preview */}
        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
          {isImage ? (
            <img
              src={receiptUrl}
              alt={receipt.fileName}
              className="max-w-full h-auto mx-auto rounded"
            />
          ) : (
            <div className="text-center py-12">
              <FileText className={cn('w-16 h-16 mx-auto mb-4', text.secondary)} />
              <p className={cn('text-sm', text.secondary)}>{receipt.fileName}</p>
              <a
                href={receiptUrl}
                download={receipt.fileName}
                className="inline-block mt-4"
              >
                <Button variant="outline" icon={<Download className="w-4 h-4" />}>
                  Download File
                </Button>
              </a>
            </div>
          )}
        </div>

        {/* Receipt Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {receipt.merchant && (
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Building2 className={cn('w-4 h-4', text.tertiary)} />
                <span className={cn('text-sm font-medium', text.label)}>Merchant</span>
              </div>
              <p className={cn('text-sm', text.primary)}>{receipt.merchant}</p>
            </div>
          )}

          {receipt.amount && (
            <div>
              <div className="flex items-center gap-2 mb-1">
                <DollarSign className={cn('w-4 h-4', text.tertiary)} />
                <span className={cn('text-sm font-medium', text.label)}>Amount</span>
              </div>
              <p className={cn('text-sm font-semibold', text.primary)}>{receipt.amount}</p>
            </div>
          )}

          {receipt.category && (
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Tag className={cn('w-4 h-4', text.tertiary)} />
                <span className={cn('text-sm font-medium', text.label)}>Category</span>
              </div>
              <p className={cn('text-sm', text.primary)}>{receipt.category}</p>
            </div>
          )}

          <div>
            <div className="flex items-center gap-2 mb-1">
              <Calendar className={cn('w-4 h-4', text.tertiary)} />
              <span className={cn('text-sm font-medium', text.label)}>Upload Date</span>
            </div>
            <p className={cn('text-sm', text.primary)}>
              {new Date(receipt.uploadDate).toLocaleString()}
            </p>
          </div>
        </div>

        {receipt.description && (
          <div>
            <span className={cn('text-sm font-medium', text.label)}>Description</span>
            <p className={cn('text-sm mt-1', text.secondary)}>{receipt.description}</p>
          </div>
        )}

        {receipt.tags && receipt.tags.length > 0 && (
          <div>
            <span className={cn('text-sm font-medium', text.label)}>Tags</span>
            <div className="flex flex-wrap gap-2 mt-2">
              {receipt.tags.map((tag, index) => (
                <span
                  key={index}
                  className={cn('text-xs px-2 py-1 rounded bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300')}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </BaseModal>
  );
};


