import { transactionService } from './db-service';
import { walletService } from './db-service';
import { activityItemService } from './db-service';
import { receiptService } from './receipts-service';
import { investmentService } from './investments-service';

export interface SearchResult {
  id: string;
  type: 'transaction' | 'wallet' | 'activity' | 'receipt' | 'investment';
  title: string;
  description?: string;
  amount?: string;
  date?: string;
  category?: string;
  url: string;
  metadata?: Record<string, any>;
}

export interface SearchFilters {
  types?: ('transaction' | 'wallet' | 'activity' | 'receipt' | 'investment')[];
  dateRange?: { start?: string; end?: string };
  amountRange?: { min?: number; max?: number };
  categories?: string[];
}

export const searchService = {
  search: (query: string, filters: SearchFilters = {}): SearchResult[] => {
    const results: SearchResult[] = [];
    const lowerQuery = query.toLowerCase().trim();

    if (!lowerQuery) return results;

    // Search transactions
    if (!filters.types || filters.types.includes('transaction')) {
      const transactions = transactionService.getAll();
      transactions.forEach((txn) => {
        const matches =
          txn.name.toLowerCase().includes(lowerQuery) ||
          txn.id.toLowerCase().includes(lowerQuery) ||
          txn.category?.toLowerCase().includes(lowerQuery) ||
          txn.amount.toLowerCase().includes(lowerQuery);

        if (matches) {
          // Apply filters
          if (filters.dateRange?.start && txn.date < filters.dateRange.start) return;
          if (filters.dateRange?.end && txn.date > filters.dateRange.end) return;
          if (filters.categories && !filters.categories.includes(txn.category || '')) return;

          results.push({
            id: txn.id,
            type: 'transaction',
            title: txn.name,
            description: txn.category,
            amount: txn.amount,
            date: txn.date,
            category: txn.category,
            url: `/transactions?highlight=${txn.id}`,
            metadata: { status: txn.status, type: txn.type },
          });
        }
      });
    }

    // Search wallets
    if (!filters.types || filters.types.includes('wallet')) {
      const wallets = walletService.getAll();
      wallets.forEach((wallet) => {
        const matches =
          wallet.name.toLowerCase().includes(lowerQuery) ||
          wallet.bankName?.toLowerCase().includes(lowerQuery) ||
          wallet.type.toLowerCase().includes(lowerQuery);

        if (matches) {
          results.push({
            id: wallet.id,
            type: 'wallet',
            title: wallet.name,
            description: `${wallet.type} • ${wallet.bankName || 'No bank'}`,
            amount: wallet.balance,
            url: `/wallets?highlight=${wallet.id}`,
            metadata: { type: wallet.type, status: wallet.status },
          });
        }
      });
    }

    // Search activity items
    if (!filters.types || filters.types.includes('activity')) {
      const activities = activityItemService.getAll() as Array<{ id: string; title: string; description?: string; category?: string; date: string; amount?: string; type?: string; status?: string }>;
      activities.forEach((activity) => {
        const matches =
          activity.title.toLowerCase().includes(lowerQuery) ||
          (activity.description?.toLowerCase() || '').includes(lowerQuery) ||
          (activity.category?.toLowerCase() || '').includes(lowerQuery);

        if (matches) {
          if (filters.dateRange?.start && activity.date < filters.dateRange.start) return;
          if (filters.dateRange?.end && activity.date > filters.dateRange.end) return;
          if (filters.categories && !filters.categories.includes(activity.category || '')) return;

          results.push({
            id: activity.id,
            type: 'activity',
            title: activity.title,
            description: activity.description,
            amount: activity.amount,
            date: activity.date,
            category: activity.category,
            url: `/activity?highlight=${activity.id}`,
            metadata: { type: activity.type, status: activity.status },
          });
        }
      });
    }

    // Search receipts
    if (!filters.types || filters.types.includes('receipt')) {
      const receipts = receiptService.getAll();
      receipts.forEach((receipt) => {
        const matches =
          receipt.fileName.toLowerCase().includes(lowerQuery) ||
          receipt.merchant?.toLowerCase().includes(lowerQuery) ||
          receipt.description?.toLowerCase().includes(lowerQuery) ||
          receipt.category?.toLowerCase().includes(lowerQuery);

        if (matches) {
          if (filters.dateRange?.start && receipt.uploadDate < filters.dateRange.start) return;
          if (filters.dateRange?.end && receipt.uploadDate > filters.dateRange.end) return;
          if (filters.categories && !filters.categories.includes(receipt.category || '')) return;

          results.push({
            id: receipt.id,
            type: 'receipt',
            title: receipt.fileName,
            description: receipt.merchant || receipt.description,
            amount: receipt.amount,
            date: receipt.uploadDate,
            category: receipt.category,
            url: `/receipts?highlight=${receipt.id}`,
            metadata: { merchant: receipt.merchant },
          });
        }
      });
    }

    // Search investments
    if (!filters.types || filters.types.includes('investment')) {
      const investments = investmentService.getAll();
      investments.forEach((investment) => {
        const matches =
          investment.name.toLowerCase().includes(lowerQuery) ||
          investment.symbol?.toLowerCase().includes(lowerQuery) ||
          investment.type.toLowerCase().includes(lowerQuery);

        if (matches) {
          if (filters.dateRange?.start && investment.purchaseDate < filters.dateRange.start) return;
          if (filters.dateRange?.end && investment.purchaseDate > filters.dateRange.end) return;

          const amount = investment.totalValue;
          if (filters.amountRange?.min && amount < filters.amountRange.min) return;
          if (filters.amountRange?.max && amount > filters.amountRange.max) return;

          results.push({
            id: investment.id,
            type: 'investment',
            title: investment.name,
            description: `${investment.type} • ${investment.symbol || 'No symbol'}`,
            amount: `$${investment.totalValue.toFixed(2)}`,
            date: investment.purchaseDate,
            url: `/investments?highlight=${investment.id}`,
            metadata: { type: investment.type, gainLoss: investment.gainLoss },
          });
        }
      });
    }

    // Sort by relevance (exact matches first, then by date)
    return results.sort((a, b) => {
      const aExact = a.title.toLowerCase() === lowerQuery;
      const bExact = b.title.toLowerCase() === lowerQuery;
      if (aExact && !bExact) return -1;
      if (!aExact && bExact) return 1;
      if (a.date && b.date) return b.date.localeCompare(a.date);
      return 0;
    });
  },

  getSearchSuggestions: (query: string, limit: number = 5): string[] => {
    if (!query || query.length < 2) return [];

    const lowerQuery = query.toLowerCase();
    const suggestions = new Set<string>();

    // Get suggestions from transactions
    const transactions = transactionService.getAll();
    transactions.forEach((txn) => {
      if (txn.name.toLowerCase().includes(lowerQuery)) {
        suggestions.add(txn.name);
      }
      if (txn.category?.toLowerCase().includes(lowerQuery)) {
        suggestions.add(txn.category);
      }
    });

    // Get suggestions from wallets
    const wallets = walletService.getAll();
    wallets.forEach((wallet) => {
      if (wallet.name.toLowerCase().includes(lowerQuery)) {
        suggestions.add(wallet.name);
      }
    });

    // Get suggestions from receipts
    const receipts = receiptService.getAll();
    receipts.forEach((receipt) => {
      if (receipt.merchant?.toLowerCase().includes(lowerQuery)) {
        suggestions.add(receipt.merchant);
      }
    });

    return Array.from(suggestions).slice(0, limit);
  },
};


