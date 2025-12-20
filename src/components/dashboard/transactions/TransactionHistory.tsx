"use client";

import { TransactionHeader } from "./TransactionHeader";
import { TransactionTable } from "./TransactionTable";
import { useTransactionHistory } from "./useTransactionHistory";
import { text, cn } from '@/lib/theme';
import { useMemo } from 'react';

interface TransactionHistoryProps {
  limit?: number;
}

export const TransactionHistory = ({ limit }: TransactionHistoryProps = {}) => {
  const { transactions, loading, handleFilterClick, handleExpandClick, handleTransactionClick } =
    useTransactionHistory();

  // Limit transactions if limit prop is provided
  const displayedTransactions = useMemo(() => {
    if (!limit) return transactions;
    // Sort by date (most recent first) and take the limit
    return [...transactions]
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, limit);
  }, [transactions, limit]);

  if (loading) {
    return <div className={cn('space-y-4', text.primary)}>Loading transactions...</div>;
  }

  return (
    <div className="space-y-4">
      <TransactionHeader
        onFilterClick={handleFilterClick}
        onExpandClick={handleExpandClick}
      />

      <TransactionTable
        transactions={displayedTransactions}
        onTransactionClick={handleTransactionClick}
      />
    </div>
  );
};

