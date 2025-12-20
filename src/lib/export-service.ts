import { walletService, transactionService } from './db-service';
import { activityItemService } from './db-service';
import { receiptService } from './receipts-service';
import { investmentService } from './investments-service';
import { tagService } from './tags-service';
import { savedReportService } from './reports-service';

export interface ExportData {
  version: string;
  exportDate: string;
  wallets: any[];
  transactions: any[];
  activities: any[];
  receipts: any[];
  investments: any[];
  tags: any[];
  savedReports: any[];
}

export const exportService = {
  exportAll: (): ExportData => {
    return {
      version: '1.0',
      exportDate: new Date().toISOString(),
      wallets: walletService.getAll(),
      transactions: transactionService.getAll(),
      activities: activityItemService.getAll(),
      receipts: receiptService.getAll(),
      investments: investmentService.getAll(),
      tags: tagService.getAll(),
      savedReports: savedReportService.getAll(),
    };
  },

  exportWallets: () => {
    return walletService.getAll();
  },

  exportTransactions: () => {
    return transactionService.getAll();
  },

  exportActivities: () => {
    return activityItemService.getAll();
  },

  exportReceipts: () => {
    return receiptService.getAll();
  },

  exportInvestments: () => {
    return investmentService.getAll();
  },

  exportTags: () => {
    return tagService.getAll();
  },

  exportReports: () => {
    return savedReportService.getAll();
  },

  exportToJSON: (data: any): string => {
    return JSON.stringify(data, null, 2);
  },

  exportToCSV: (data: any[], headers: string[]): string => {
    if (data.length === 0) {
      return headers.join(',');
    }

    const rows = [headers.join(',')];
    
    data.forEach((item) => {
      const row = headers.map((header) => {
        const value = item[header];
        if (value === null || value === undefined) return '';
        if (typeof value === 'object') return JSON.stringify(value);
        const stringValue = String(value);
        // Escape commas and quotes
        if (stringValue.includes(',') || stringValue.includes('"') || stringValue.includes('\n')) {
          return `"${stringValue.replace(/"/g, '""')}"`;
        }
        return stringValue;
      });
      rows.push(row.join(','));
    });

    return rows.join('\n');
  },
};

export const importService = {
  importAll: async (data: ExportData): Promise<{ success: boolean; errors: string[] }> => {
    const errors: string[] = [];

    try {
      // Import wallets
      if (data.wallets) {
        try {
          data.wallets.forEach((wallet) => {
            try {
              walletService.create(wallet);
            } catch (error) {
              errors.push(`Failed to import wallet ${wallet.id}: ${error}`);
            }
          });
        } catch (error) {
          errors.push(`Failed to import wallets: ${error}`);
        }
      }

      // Import transactions
      if (data.transactions) {
        try {
          data.transactions.forEach((transaction) => {
            try {
              transactionService.create(transaction);
            } catch (error) {
              errors.push(`Failed to import transaction ${transaction.id}: ${error}`);
            }
          });
        } catch (error) {
          errors.push(`Failed to import transactions: ${error}`);
        }
      }

      // Import activities
      if (data.activities) {
        try {
          data.activities.forEach((activity) => {
            try {
              // Note: activityItemService.create would need to be implemented
              // For now, we'll skip this
            } catch (error) {
              errors.push(`Failed to import activity ${activity.id}: ${error}`);
            }
          });
        } catch (error) {
          errors.push(`Failed to import activities: ${error}`);
        }
      }

      // Import receipts
      if (data.receipts) {
        try {
          data.receipts.forEach((receipt) => {
            try {
              receiptService.create(receipt);
            } catch (error) {
              errors.push(`Failed to import receipt ${receipt.id}: ${error}`);
            }
          });
        } catch (error) {
          errors.push(`Failed to import receipts: ${error}`);
        }
      }

      // Import investments
      if (data.investments) {
        try {
          data.investments.forEach((investment) => {
            try {
              investmentService.create(investment);
            } catch (error) {
              errors.push(`Failed to import investment ${investment.id}: ${error}`);
            }
          });
        } catch (error) {
          errors.push(`Failed to import investments: ${error}`);
        }
      }

      // Import tags
      if (data.tags) {
        try {
          data.tags.forEach((tag) => {
            try {
              tagService.create(tag);
            } catch (error) {
              errors.push(`Failed to import tag ${tag.id}: ${error}`);
            }
          });
        } catch (error) {
          errors.push(`Failed to import tags: ${error}`);
        }
      }

      // Import saved reports
      if (data.savedReports) {
        try {
          data.savedReports.forEach((report) => {
            try {
              savedReportService.create(report);
            } catch (error) {
              errors.push(`Failed to import report ${report.id}: ${error}`);
            }
          });
        } catch (error) {
          errors.push(`Failed to import reports: ${error}`);
        }
      }

      return { success: errors.length === 0, errors };
    } catch (error) {
      return { success: false, errors: [`Import failed: ${error}`] };
    }
  },

  validateImportData: (data: any): { valid: boolean; errors: string[] } => {
    const errors: string[] = [];

    if (!data || typeof data !== 'object') {
      errors.push('Invalid data format');
      return { valid: false, errors };
    }

    if (data.version && typeof data.version !== 'string') {
      errors.push('Invalid version format');
    }

    if (data.wallets && !Array.isArray(data.wallets)) {
      errors.push('Wallets must be an array');
    }

    if (data.transactions && !Array.isArray(data.transactions)) {
      errors.push('Transactions must be an array');
    }

    return { valid: errors.length === 0, errors };
  },
};


