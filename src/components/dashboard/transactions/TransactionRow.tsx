'use client';

import { Transaction } from './transactionsData';
import { getStatusColor, getStatusDot, getStatusBg, getInitials, getAvatarGradient } from './transactionUtils';
import { text, border, cn } from '@/lib/theme';

interface TransactionRowProps {
  transaction: Transaction;
  onClick?: (transaction: Transaction) => void;
}

export const TransactionRow: React.FC<TransactionRowProps> = ({
  transaction,
  onClick,
}) => {
  const isIncome = transaction.type === 'income';
  const amountColor = isIncome ? 'text-green-600' : 'text-red-600';
  const amountPrefix = isIncome ? '+' : '-';

  return (
    <tr
      onClick={() => onClick?.(transaction)}
      className={cn(
        'border-b transition-all duration-200 cursor-pointer group',
        border.light,
        'hover:bg-gray-50 dark:hover:bg-gray-800/50'
      )}
    >
      <td className="py-4 px-4">
        <div className="flex items-center gap-3">
          <div
            className={cn(
              'w-10 h-10 rounded-full bg-gradient-to-br',
              getAvatarGradient(transaction.name),
              'flex items-center justify-center text-white text-xs font-semibold',
              'shadow-sm group-hover:shadow-md transition-shadow'
            )}
          >
            {getInitials(transaction.name)}
          </div>
          <div className="flex flex-col">
            <span className={cn('text-sm font-medium group-hover:text-gray-950 dark:group-hover:text-gray-100', text.primary)}>
              {transaction.name}
            </span>
            {transaction.category && (
              <span className={cn('text-xs', text.tertiary)}>{transaction.category}</span>
            )}
          </div>
        </div>
      </td>
      <td className="py-4 px-4">
        <span className={cn('text-sm font-mono', text.secondary)}>{transaction.id}</span>
      </td>
      <td className="py-4 px-4">
        <span
          className={cn(
            'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium',
            getStatusColor(transaction.status),
            getStatusBg(transaction.status)
          )}
        >
          <span className={cn('w-1.5 h-1.5 rounded-full', getStatusDot(transaction.status))}></span>
          {transaction.status}
        </span>
      </td>
      <td className="py-4 px-4">
        <span className={cn('text-sm', text.secondary)}>{transaction.date}</span>
      </td>
      <td className="py-4 px-4 text-right">
        <span className={cn('text-sm font-semibold', amountColor)}>
          {amountPrefix}{transaction.amount}
        </span>
      </td>
    </tr>
  );
};

