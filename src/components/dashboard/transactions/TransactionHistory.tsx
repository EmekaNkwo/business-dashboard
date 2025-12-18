"use client";

import { TransactionHeader } from "./TransactionHeader";
import { TransactionTable } from "./TransactionTable";
import { useTransactionHistory } from "./useTransactionHistory";
import { text, cn } from '@/lib/theme';

export const TransactionHistory = () => {
  const { transactions, loading, handleFilterClick, handleExpandClick, handleTransactionClick } =
    useTransactionHistory();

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
        transactions={transactions}
        onTransactionClick={handleTransactionClick}
      />
    </div>
  );
};

