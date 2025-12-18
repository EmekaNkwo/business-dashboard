import { useCallback, useEffect } from 'react';
import { Transaction } from './transactionsData';
import { useTransactionStore } from '@/store/transactionStore';

export const useTransactionHistory = () => {
  const { transactions, fetchTransactions, loading } = useTransactionStore();

  // Fetch transactions on mount
  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  const handleFilterClick = useCallback(() => {
    // Handle filter logic
    console.log('Filter clicked');
    // You can add filter state management here
  }, []);

  const handleExpandClick = useCallback(() => {
    // Handle expand logic
    console.log('Expand clicked');
    // You can add expand/collapse functionality here
  }, []);

  const handleTransactionClick = useCallback((transaction: Transaction) => {
    // Handle transaction click
    console.log('Transaction clicked:', transaction);
    // You can navigate to transaction details or show a modal
  }, []);

  return {
    transactions,
    loading,
    handleFilterClick,
    handleExpandClick,
    handleTransactionClick,
  };
};

