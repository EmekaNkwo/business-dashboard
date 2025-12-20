'use client';

import { Card } from '@/components/ui/Card';
import { FileText, Download, Edit, Trash2, Tag, Calendar, DollarSign, Building2 } from 'lucide-react';
import { Receipt } from '@/lib/receipts-service';
import { text, cn } from '@/lib/theme';
import { Button } from '@/components/ui/Button';

interface ReceiptCardProps {
  receipt: Receipt;
  onView: (receipt: Receipt) => void;
  onEdit: (receipt: Receipt) => void;
  onDelete: (id: string) => void;
}

const formatFileSize = (bytes?: number) => {
  if (!bytes) return 'Unknown';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

const getFileIcon = (mimeType?: string) => {
  if (!mimeType) return <FileText className="w-8 h-8" />;
  if (mimeType.startsWith('image/')) return '🖼️';
  if (mimeType.startsWith('application/pdf')) return '📄';
  return <FileText className="w-8 h-8" />;
};

export const ReceiptCard: React.FC<ReceiptCardProps> = ({
  receipt,
  onView,
  onEdit,
  onDelete,
}) => {
  const fileIcon = getFileIcon(receipt.mimeType);
  const receiptUrl = `/api/receipts/${receipt.id}`;

  return (
    <Card className="p-6 hover:shadow-md transition-all">
      <div className="flex items-start gap-4">
        {/* File Icon/Preview */}
        <div
          className={cn(
            'w-20 h-20 rounded-lg flex items-center justify-center text-4xl',
            'bg-gray-100 dark:bg-gray-700',
            'cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors'
          )}
          onClick={() => onView(receipt)}
        >
          {fileIcon}
        </div>

        {/* Receipt Info */}
        <div className="flex-1 min-w-0">
          <h3
            className={cn('font-semibold mb-2 cursor-pointer hover:text-orange-600 transition-colors', text.primary)}
            onClick={() => onView(receipt)}
          >
            {receipt.fileName}
          </h3>

          <div className="space-y-1 mb-3">
            {receipt.merchant && (
              <div className="flex items-center gap-2">
                <Building2 className={cn('w-4 h-4', text.tertiary)} />
                <span className={cn('text-sm', text.secondary)}>{receipt.merchant}</span>
              </div>
            )}
            {receipt.amount && (
              <div className="flex items-center gap-2">
                <DollarSign className={cn('w-4 h-4', text.tertiary)} />
                <span className={cn('text-sm font-medium', text.primary)}>{receipt.amount}</span>
              </div>
            )}
            {receipt.category && (
              <div className="flex items-center gap-2">
                <Tag className={cn('w-4 h-4', text.tertiary)} />
                <span className={cn('text-xs px-2 py-0.5 rounded bg-gray-100 dark:bg-gray-700', text.secondary)}>
                  {receipt.category}
                </span>
              </div>
            )}
            <div className="flex items-center gap-2">
              <Calendar className={cn('w-4 h-4', text.tertiary)} />
              <span className={cn('text-xs', text.tertiary)}>
                {new Date(receipt.uploadDate).toLocaleDateString()}
              </span>
            </div>
          </div>

          {receipt.description && (
            <p className={cn('text-sm mb-3 line-clamp-2', text.secondary)}>{receipt.description}</p>
          )}

          {receipt.tags && receipt.tags.length > 0 && (
            <div className="flex flex-wrap gap-1 mb-3">
              {receipt.tags.map((tag, index) => (
                <span
                  key={index}
                  className={cn('text-xs px-2 py-0.5 rounded bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300')}
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          <div className="flex items-center justify-between">
            <span className={cn('text-xs', text.tertiary)}>{formatFileSize(receipt.fileSize)}</span>
            <div className="flex items-center gap-2">
              <a
                href={receiptUrl}
                download={receipt.fileName}
                className={cn('p-1.5 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors', text.secondary)}
                onClick={(e) => e.stopPropagation()}
              >
                <Download className="w-4 h-4" />
              </a>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onEdit(receipt);
                }}
                className={cn('p-1.5 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors', text.secondary)}
              >
                <Edit className="w-4 h-4" />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(receipt.id);
                }}
                className={cn('p-1.5 rounded hover:bg-red-100 dark:hover:bg-red-900/20 transition-colors text-red-600 dark:text-red-400')}
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};


