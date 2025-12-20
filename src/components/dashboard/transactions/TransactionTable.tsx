'use client';

import { Card } from '../../ui/Card';
import { TransactionRow } from './TransactionRow';
import { Transaction } from './transactionsData';
import { bg, text, border, cn } from '@/lib/theme';

interface TransactionTableProps {
  transactions: Transaction[];
  onTransactionClick?: (transaction: Transaction) => void;
}

export const TransactionTable: React.FC<TransactionTableProps> = ({
  transactions,
  onTransactionClick,
}) => {
  return (
    <Card className="overflow-hidden">
      <div className="overflow-x-auto -mx-4 sm:mx-0">
        <table className="w-full min-w-[640px] sm:min-w-0">
          <thead>
            <tr className={cn('border-b bg-gray-50/50 dark:bg-gray-800/50', border.default)}>
              <th className={cn('text-left py-3 px-3 sm:py-3.5 sm:px-4 text-xs font-semibold uppercase tracking-wider', text.label)}>
                Name
              </th>
              <th className={cn('text-left py-3 px-3 sm:py-3.5 sm:px-4 text-xs font-semibold uppercase tracking-wider hidden md:table-cell', text.label)}>
                ID
              </th>
              <th className={cn('text-left py-3 px-3 sm:py-3.5 sm:px-4 text-xs font-semibold uppercase tracking-wider', text.label)}>
                Status
              </th>
              <th className={cn('text-left py-3 px-3 sm:py-3.5 sm:px-4 text-xs font-semibold uppercase tracking-wider hidden sm:table-cell', text.label)}>
                Date
              </th>
              <th className={cn('text-right py-3 px-3 sm:py-3.5 sm:px-4 text-xs font-semibold uppercase tracking-wider', text.label)}>
                Amount
              </th>
            </tr>
          </thead>
          <tbody>
            {transactions.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-12 text-center">
                  <p className={cn('text-sm', text.tertiary)}>No transactions found</p>
                </td>
              </tr>
            ) : (
              transactions.map((transaction) => (
                <TransactionRow
                  key={transaction.id}
                  transaction={transaction}
                  onClick={onTransactionClick}
                />
              ))
            )}
          </tbody>
        </table>
      </div>
    </Card>
  );
};

