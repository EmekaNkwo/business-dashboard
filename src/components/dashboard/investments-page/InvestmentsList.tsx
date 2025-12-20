'use client';

import { Card } from '@/components/ui/Card';
import { Investment } from '@/lib/investments-service';
import { TrendingUp, TrendingDown, Edit, Trash2, Eye } from 'lucide-react';
import { text, cn } from '@/lib/theme';
import { Button } from '@/components/ui/Button';

interface InvestmentsListProps {
  investments: Investment[];
  onView: (investment: Investment) => void;
  onEdit: (investment: Investment) => void;
  onDelete: (id: string) => void;
}

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
};

const getTypeLabel = (type: string) => {
  return type.replace('_', ' ').replace(/\b\w/g, (l) => l.toUpperCase());
};

export const InvestmentsList: React.FC<InvestmentsListProps> = ({
  investments,
  onView,
  onEdit,
  onDelete,
}) => {
  if (investments.length === 0) {
    return (
      <div className="text-center py-12">
        <p className={cn('text-lg mb-2', text.secondary)}>No investments found</p>
        <p className={cn('text-sm', text.tertiary)}>Add your first investment to get started</p>
      </div>
    );
  }

  return (
    <Card className="overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b" style={{ borderColor: 'var(--border)' }}>
              <th className={cn('text-left py-3.5 px-4 text-xs font-semibold uppercase tracking-wider', text.secondary)}>
                Investment
              </th>
              <th className={cn('text-left py-3.5 px-4 text-xs font-semibold uppercase tracking-wider', text.secondary)}>
                Type
              </th>
              <th className={cn('text-right py-3.5 px-4 text-xs font-semibold uppercase tracking-wider', text.secondary)}>
                Quantity
              </th>
              <th className={cn('text-right py-3.5 px-4 text-xs font-semibold uppercase tracking-wider', text.secondary)}>
                Current Price
              </th>
              <th className={cn('text-right py-3.5 px-4 text-xs font-semibold uppercase tracking-wider', text.secondary)}>
                Total Value
              </th>
              <th className={cn('text-right py-3.5 px-4 text-xs font-semibold uppercase tracking-wider', text.secondary)}>
                Gain/Loss
              </th>
              <th className={cn('text-right py-3.5 px-4 text-xs font-semibold uppercase tracking-wider', text.secondary)}>
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {investments.map((investment) => (
              <tr
                key={investment.id}
                className="border-b hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
                style={{ borderColor: 'var(--border)' }}
              >
                <td className="py-4 px-4">
                  <div>
                    <p className={cn('font-medium', text.primary)}>{investment.name}</p>
                    {investment.symbol && (
                      <p className={cn('text-xs', text.tertiary)}>{investment.symbol}</p>
                    )}
                  </div>
                </td>
                <td className="py-4 px-4">
                  <span className={cn('text-xs px-2 py-1 rounded bg-gray-100 dark:bg-gray-700', text.secondary)}>
                    {getTypeLabel(investment.type)}
                  </span>
                </td>
                <td className={cn('py-4 px-4 text-right', text.primary)}>
                  {investment.quantity.toLocaleString()}
                </td>
                <td className={cn('py-4 px-4 text-right', text.primary)}>
                  {formatCurrency(investment.currentPrice || investment.purchasePrice)}
                </td>
                <td className={cn('py-4 px-4 text-right font-semibold', text.primary)}>
                  {formatCurrency(investment.totalValue)}
                </td>
                <td className="py-4 px-4 text-right">
                  <div className="flex items-center justify-end gap-1">
                    {investment.gainLoss >= 0 ? (
                      <TrendingUp className="w-4 h-4 text-green-500" />
                    ) : (
                      <TrendingDown className="w-4 h-4 text-red-500" />
                    )}
                    <span
                      className={cn(
                        'text-sm font-semibold',
                        investment.gainLoss >= 0
                          ? 'text-green-600 dark:text-green-400'
                          : 'text-red-600 dark:text-red-400'
                      )}
                    >
                      {formatCurrency(investment.gainLoss)} ({investment.gainLossPercent >= 0 ? '+' : ''}
                      {investment.gainLossPercent.toFixed(2)}%)
                    </span>
                  </div>
                </td>
                <td className="py-4 px-4">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => onView(investment)}
                      className={cn('p-1.5 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors', text.secondary)}
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onEdit(investment)}
                      className={cn('p-1.5 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors', text.secondary)}
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onDelete(investment.id)}
                      className="p-1.5 rounded hover:bg-red-100 dark:hover:bg-red-900/20 transition-colors text-red-600 dark:text-red-400"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
};


