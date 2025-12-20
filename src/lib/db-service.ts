import db from './db';
import { Wallet, WalletType, WalletStatus } from '../components/dashboard/wallets-page/walletsData';
import { Transaction } from '../components/dashboard/transactions/transactionsData';
import { SummaryDataPoint } from '../components/dashboard/summary/summaryData';
import { currencyService } from './currency-service';

// Wallet operations
export const walletService = {
  getAll: (): Wallet[] => {
    const stmt = db.prepare('SELECT * FROM wallets ORDER BY createdAt DESC');
    return stmt.all() as Wallet[];
  },

  getById: (id: string): Wallet | undefined => {
    const stmt = db.prepare('SELECT * FROM wallets WHERE id = ?');
    return stmt.get(id) as Wallet | undefined;
  },

  create: (wallet: Omit<Wallet, 'id'> & { id?: string }): Wallet => {
    const id = wallet.id || `wallet-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const currency = wallet.currency || 'USD';
    const balanceAmount = currencyService.parseAmount(wallet.balance);
    const balanceInBaseCurrency = currencyService.convert(balanceAmount, currency, 'USD');
    const exchangeRate = currencyService.getExchangeRate(currency, 'USD');

    const stmt = db.prepare(`
      INSERT INTO wallets (
        id, name, type, status, balance, balanceInBaseCurrency, currency, exchangeRate,
        accountNumber, bankName, cardNumber, expiryDate, holderName, icon, color,
        transactions, lastTransaction
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    stmt.run(
      id,
      wallet.name,
      wallet.type,
      wallet.status,
      wallet.balance,
      balanceInBaseCurrency,
      currency,
      exchangeRate,
      wallet.accountNumber || null,
      wallet.bankName || null,
      wallet.cardNumber || null,
      wallet.expiryDate || null,
      wallet.holderName || null,
      wallet.icon || null,
      wallet.color || null,
      wallet.transactions || 0,
      wallet.lastTransaction || null
    );

    return walletService.getById(id)!;
  },

  update: (id: string, updates: Partial<Wallet>): Wallet => {
    const fields: string[] = [];
    const values: any[] = [];

    Object.entries(updates).forEach(([key, value]) => {
      if (key !== 'id' && value !== undefined) {
        fields.push(`${key} = ?`);
        values.push(value);
      }
    });

    if (fields.length === 0) {
      return walletService.getById(id)!;
    }

    fields.push('updatedAt = datetime("now")');
    values.push(id);

    const stmt = db.prepare(`UPDATE wallets SET ${fields.join(', ')} WHERE id = ?`);
    stmt.run(...values);

    return walletService.getById(id)!;
  },

  delete: (id: string): void => {
    const stmt = db.prepare('DELETE FROM wallets WHERE id = ?');
    stmt.run(id);
  },

  getByType: (type: WalletType): Wallet[] => {
    const stmt = db.prepare('SELECT * FROM wallets WHERE type = ? ORDER BY createdAt DESC');
    return stmt.all(type) as Wallet[];
  },

  getByStatus: (status: WalletStatus): Wallet[] => {
    const stmt = db.prepare('SELECT * FROM wallets WHERE status = ? ORDER BY createdAt DESC');
    return stmt.all(status) as Wallet[];
  },
};

// Transaction operations
export const transactionService = {
  getAll: (): Transaction[] => {
    const stmt = db.prepare('SELECT * FROM transactions ORDER BY date DESC, createdAt DESC');
    return stmt.all() as Transaction[];
  },

  getById: (id: string): Transaction | undefined => {
    const stmt = db.prepare('SELECT * FROM transactions WHERE id = ?');
    return stmt.get(id) as Transaction | undefined;
  },

  getByWalletId: (walletId: string): Transaction[] => {
    const stmt = db.prepare('SELECT * FROM transactions WHERE walletId = ? ORDER BY date DESC');
    return stmt.all(walletId) as Transaction[];
  },

  create: (transaction: Omit<Transaction, 'id'> & { id?: string; walletId?: string }): Transaction => {
    const id = transaction.id || `txn-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const stmt = db.prepare(`
      INSERT INTO transactions (
        id, walletId, name, status, date, amount, type, category
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);

    stmt.run(
      id,
      transaction.walletId || null,
      transaction.name,
      transaction.status,
      transaction.date,
      transaction.amount,
      transaction.type || null,
      transaction.category || null
    );

    return transactionService.getById(id)!;
  },

  update: (id: string, updates: Partial<Transaction>): Transaction => {
    const fields: string[] = [];
    const values: any[] = [];

    Object.entries(updates).forEach(([key, value]) => {
      if (key !== 'id' && value !== undefined) {
        fields.push(`${key} = ?`);
        values.push(value);
      }
    });

    if (fields.length === 0) {
      return transactionService.getById(id)!;
    }

    fields.push('updatedAt = datetime("now")');
    values.push(id);

    const stmt = db.prepare(`UPDATE transactions SET ${fields.join(', ')} WHERE id = ?`);
    stmt.run(...values);

    return transactionService.getById(id)!;
  },

  delete: (id: string): void => {
    const stmt = db.prepare('DELETE FROM transactions WHERE id = ?');
    stmt.run(id);
  },
};

// Summary operations
export const summaryService = {
  getWeeklyData: (): SummaryDataPoint[] => {
    const stmt = db.prepare('SELECT * FROM summary_data WHERE period = ? ORDER BY name');
    return stmt.all('weekly') as SummaryDataPoint[];
  },

  getMonthlyData: (): SummaryDataPoint[] => {
    const stmt = db.prepare('SELECT * FROM summary_data WHERE period = ? ORDER BY name');
    return stmt.all('monthly') as SummaryDataPoint[];
  },

  getMetrics: () => {
    const stmt = db.prepare('SELECT * FROM summary_metrics ORDER BY createdAt');
    const rows = stmt.all() as any[];
    return rows.map(row => ({
      ...row,
      trendPositive: row.trendPositive === 1,
    }));
  },

  getAverageCards: () => {
    const stmt = db.prepare('SELECT * FROM average_cards ORDER BY createdAt');
    const rows = stmt.all() as any[];
    return rows.map(row => ({
      ...row,
      trendPositive: row.trendPositive === 1,
    }));
  },
};

// Activity operations
export const activityService = {
  getAll: () => {
    const stmt = db.prepare('SELECT * FROM activity_data ORDER BY createdAt');
    const rows = stmt.all() as any[];
    return rows.map(row => ({
      ...row,
      trendPositive: row.trendPositive === 1,
      chartData: JSON.parse(row.chartData || '[]'),
    }));
  },

  getById: (id: string) => {
    const stmt = db.prepare('SELECT * FROM activity_data WHERE id = ?');
    const row = stmt.get(id) as any;
    if (!row) return undefined;
    return {
      ...row,
      trendPositive: row.trendPositive === 1,
      chartData: JSON.parse(row.chartData || '[]'),
    };
  },
};

// Business prompts operations
export const businessPromptService = {
  getAll: () => {
    const stmt = db.prepare('SELECT * FROM business_prompts ORDER BY createdAt');
    return stmt.all();
  },

  getById: (id: string) => {
    const stmt = db.prepare('SELECT * FROM business_prompts WHERE id = ?');
    return stmt.get(id);
  },
};

// Activity items operations
export const activityItemService = {
  getAll: () => {
    const stmt = db.prepare('SELECT * FROM activity_items ORDER BY date DESC, time DESC');
    return stmt.all();
  },

  getById: (id: string) => {
    const stmt = db.prepare('SELECT * FROM activity_items WHERE id = ?');
    return stmt.get(id);
  },
};

// Settings operations
export const settingsService = {
  getAll: () => {
    const stmt = db.prepare('SELECT * FROM settings ORDER BY sectionId, createdAt');
    return stmt.all();
  },

  getBySection: (sectionId: string) => {
    const stmt = db.prepare('SELECT * FROM settings WHERE sectionId = ? ORDER BY createdAt');
    return stmt.all(sectionId);
  },

  update: (sectionId: string, settingId: string, value: string) => {
    const stmt = db.prepare(`
      UPDATE settings 
      SET value = ?, updatedAt = datetime('now')
      WHERE sectionId = ? AND settingId = ?
    `);
    stmt.run(value, sectionId, settingId);
    return settingsService.getBySection(sectionId);
  },
};
