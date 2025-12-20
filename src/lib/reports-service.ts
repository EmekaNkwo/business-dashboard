import db from './db';
import { transactionService } from './db-service';

export interface ReportFilters {
  startDate?: string;
  endDate?: string;
  walletIds?: string[];
  categories?: string[];
  types?: ('income' | 'expense')[];
  statuses?: string[];
}

export interface IncomeExpenseReport {
  totalIncome: number;
  totalExpenses: number;
  netAmount: number;
  incomeCount: number;
  expenseCount: number;
  data: Array<{
    date: string;
    income: number;
    expenses: number;
  }>;
}

export interface CategoryBreakdown {
  category: string;
  amount: number;
  count: number;
  percentage: number;
}

export interface CashFlowReport {
  period: string;
  openingBalance: number;
  closingBalance: number;
  totalInflow: number;
  totalOutflow: number;
  netFlow: number;
}

export interface ProfitLossReport {
  period: string;
  revenue: number;
  expenses: number;
  profit: number;
  profitMargin: number;
}

export interface SavedReport {
  id: string;
  name: string;
  type: string;
  dateRange: string;
  filters?: string;
  createdAt: string;
  updatedAt: string;
}

// Generate income vs expense report
export function generateIncomeExpenseReport(filters: ReportFilters = {}): IncomeExpenseReport {
  let query = 'SELECT * FROM transactions WHERE 1=1';
  const params: any[] = [];

  if (filters.startDate) {
    query += ' AND date >= ?';
    params.push(filters.startDate);
  }

  if (filters.endDate) {
    query += ' AND date <= ?';
    params.push(filters.endDate);
  }

  if (filters.walletIds && filters.walletIds.length > 0) {
    query += ` AND walletId IN (${filters.walletIds.map(() => '?').join(',')})`;
    params.push(...filters.walletIds);
  }

  if (filters.categories && filters.categories.length > 0) {
    query += ` AND category IN (${filters.categories.map(() => '?').join(',')})`;
    params.push(...filters.categories);
  }

  if (filters.types && filters.types.length > 0) {
    query += ` AND type IN (${filters.types.map(() => '?').join(',')})`;
    params.push(...filters.types);
  }

  if (filters.statuses && filters.statuses.length > 0) {
    query += ` AND status IN (${filters.statuses.map(() => '?').join(',')})`;
    params.push(...filters.statuses);
  }

  query += ' ORDER BY date ASC';

  const stmt = db.prepare(query);
  const transactions = stmt.all(...params) as any[];

  let totalIncome = 0;
  let totalExpenses = 0;
  let incomeCount = 0;
  let expenseCount = 0;

  const dateMap = new Map<string, { income: number; expenses: number }>();

  transactions.forEach((txn) => {
    const amount = parseFloat(txn.amount.replace(/[^0-9.-]+/g, '')) || 0;

    if (txn.type === 'income') {
      totalIncome += amount;
      incomeCount++;
    } else if (txn.type === 'expense') {
      totalExpenses += amount;
      expenseCount++;
    }

    if (!dateMap.has(txn.date)) {
      dateMap.set(txn.date, { income: 0, expenses: 0 });
    }

    const dayData = dateMap.get(txn.date)!;
    if (txn.type === 'income') {
      dayData.income += amount;
    } else {
      dayData.expenses += amount;
    }
  });

  const data = Array.from(dateMap.entries())
    .map(([date, values]) => ({
      date,
      income: values.income,
      expenses: values.expenses,
    }))
    .sort((a, b) => a.date.localeCompare(b.date));

  return {
    totalIncome,
    totalExpenses,
    netAmount: totalIncome - totalExpenses,
    incomeCount,
    expenseCount,
    data,
  };
}

// Generate category breakdown report
export function generateCategoryBreakdown(filters: ReportFilters = {}): CategoryBreakdown[] {
  let query = 'SELECT category, type, amount FROM transactions WHERE category IS NOT NULL';
  const params: any[] = [];

  if (filters.startDate) {
    query += ' AND date >= ?';
    params.push(filters.startDate);
  }

  if (filters.endDate) {
    query += ' AND date <= ?';
    params.push(filters.endDate);
  }

  if (filters.walletIds && filters.walletIds.length > 0) {
    query += ` AND walletId IN (${filters.walletIds.map(() => '?').join(',')})`;
    params.push(...filters.walletIds);
  }

  if (filters.types && filters.types.length > 0) {
    query += ` AND type IN (${filters.types.map(() => '?').join(',')})`;
    params.push(...filters.types);
  }

  const stmt = db.prepare(query);
  const transactions = stmt.all(...params) as any[];

  const categoryMap = new Map<string, { amount: number; count: number }>();

  transactions.forEach((txn) => {
    const amount = parseFloat(txn.amount.replace(/[^0-9.-]+/g, '')) || 0;
    const category = txn.category || 'Uncategorized';

    if (!categoryMap.has(category)) {
      categoryMap.set(category, { amount: 0, count: 0 });
    }

    const catData = categoryMap.get(category)!;
    catData.amount += Math.abs(amount);
    catData.count += 1;
  });

  const total = Array.from(categoryMap.values()).reduce((sum, cat) => sum + cat.amount, 0);

  return Array.from(categoryMap.entries())
    .map(([category, data]) => ({
      category,
      amount: data.amount,
      count: data.count,
      percentage: total > 0 ? (data.amount / total) * 100 : 0,
    }))
    .sort((a, b) => b.amount - a.amount);
}

// Generate cash flow report
export function generateCashFlowReport(startDate: string, endDate: string): CashFlowReport {
  const transactions = transactionService.getAll();
  
  const filtered = transactions.filter(
    (txn) => txn.date >= startDate && txn.date <= endDate
  );

  let totalInflow = 0;
  let totalOutflow = 0;

  filtered.forEach((txn) => {
    const amount = parseFloat(txn.amount.replace(/[^0-9.-]+/g, '')) || 0;
    if (txn.type === 'income') {
      totalInflow += amount;
    } else {
      totalOutflow += amount;
    }
  });

  // Calculate opening balance (sum of all transactions before start date)
  const beforeStart = transactions.filter((txn) => txn.date < startDate);
  let openingBalance = 0;
  beforeStart.forEach((txn) => {
    const amount = parseFloat(txn.amount.replace(/[^0-9.-]+/g, '')) || 0;
    if (txn.type === 'income') {
      openingBalance += amount;
    } else {
      openingBalance -= amount;
    }
  });

  const netFlow = totalInflow - totalOutflow;
  const closingBalance = openingBalance + netFlow;

  return {
    period: `${startDate} to ${endDate}`,
    openingBalance,
    closingBalance,
    totalInflow,
    totalOutflow,
    netFlow,
  };
}

// Generate profit/loss report
export function generateProfitLossReport(startDate: string, endDate: string): ProfitLossReport {
  const report = generateIncomeExpenseReport({ startDate, endDate });
  const profit = report.totalIncome - report.totalExpenses;
  const profitMargin = report.totalIncome > 0 ? (profit / report.totalIncome) * 100 : 0;

  return {
    period: `${startDate} to ${endDate}`,
    revenue: report.totalIncome,
    expenses: report.totalExpenses,
    profit,
    profitMargin,
  };
}

// Saved reports operations
export const savedReportService = {
  getAll: (): SavedReport[] => {
    const stmt = db.prepare('SELECT * FROM saved_reports ORDER BY createdAt DESC');
    return stmt.all() as SavedReport[];
  },

  getById: (id: string): SavedReport | undefined => {
    const stmt = db.prepare('SELECT * FROM saved_reports WHERE id = ?');
    return stmt.get(id) as SavedReport | undefined;
  },

  create: (report: Omit<SavedReport, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }): SavedReport => {
    const id = report.id || `report-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const stmt = db.prepare(`
      INSERT INTO saved_reports (id, name, type, dateRange, filters)
      VALUES (?, ?, ?, ?, ?)
    `);

    stmt.run(
      id,
      report.name,
      report.type,
      report.dateRange,
      report.filters ? JSON.stringify(report.filters) : null
    );

    return savedReportService.getById(id)!;
  },

  delete: (id: string): void => {
    const stmt = db.prepare('DELETE FROM saved_reports WHERE id = ?');
    stmt.run(id);
  },
};


