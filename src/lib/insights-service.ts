import db from './db';
import { transactionService, walletService } from './db-service';
import { investmentService } from './investments-service';

export interface FinancialInsight {
  id: string;
  userId: string;
  type: 'spending_pattern' | 'income_trend' | 'budget_alert' | 'savings_opportunity' | 'investment_recommendation' | 'cash_flow_warning' | 'category_analysis' | 'anomaly_detection';
  title: string;
  description: string;
  severity: 'info' | 'warning' | 'critical';
  category?: string;
  amount?: number;
  percentage?: number;
  metadata?: Record<string, any>;
  actionable: boolean;
  actionUrl?: string;
  actionLabel?: string;
  read: boolean;
  createdAt: string;
  readAt?: string;
}

export const insightsService = {
  // CRUD operations
  getAll: (userId: string = 'default', unreadOnly: boolean = false): FinancialInsight[] => {
    let query = 'SELECT * FROM financial_insights WHERE userId = ?';
    if (unreadOnly) {
      query += ' AND read = 0';
    }
    query += ' ORDER BY createdAt DESC';
    const stmt = db.prepare(query);
    const rows = stmt.all(userId) as any[];
    return rows.map((row) => ({
      ...row,
      metadata: row.metadata ? JSON.parse(row.metadata) : undefined,
      actionable: row.actionable === 1,
      read: row.read === 1,
    }));
  },

  getById: (id: string): FinancialInsight | undefined => {
    const stmt = db.prepare('SELECT * FROM financial_insights WHERE id = ?');
    const row = stmt.get(id) as any;
    if (!row) return undefined;
    return {
      ...row,
      metadata: row.metadata ? JSON.parse(row.metadata) : undefined,
      actionable: row.actionable === 1,
      read: row.read === 1,
    };
  },

  create: (insight: Omit<FinancialInsight, 'id' | 'createdAt' | 'read' | 'readAt'> & { id?: string }): FinancialInsight => {
    const id = insight.id || `insight-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const stmt = db.prepare(`
      INSERT INTO financial_insights (
        id, userId, type, title, description, severity, category, amount, percentage,
        metadata, actionable, actionUrl, actionLabel
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    stmt.run(
      id,
      insight.userId,
      insight.type,
      insight.title,
      insight.description,
      insight.severity,
      insight.category || null,
      insight.amount || null,
      insight.percentage || null,
      insight.metadata ? JSON.stringify(insight.metadata) : null,
      insight.actionable ? 1 : 0,
      insight.actionUrl || null,
      insight.actionLabel || null
    );

    return insightsService.getById(id)!;
  },

  markAsRead: (id: string): void => {
    const stmt = db.prepare(`
      UPDATE financial_insights
      SET read = 1, readAt = datetime('now')
      WHERE id = ?
    `);
    stmt.run(id);
  },

  markAllAsRead: (userId: string): void => {
    const stmt = db.prepare(`
      UPDATE financial_insights
      SET read = 1, readAt = datetime('now')
      WHERE userId = ? AND read = 0
    `);
    stmt.run(userId);
  },

  delete: (id: string): void => {
    const stmt = db.prepare('DELETE FROM financial_insights WHERE id = ?');
    stmt.run(id);
  },

  // Insight generation
  generateInsights: (userId: string = 'default'): FinancialInsight[] => {
    const insights: Omit<FinancialInsight, 'id' | 'read' | 'createdAt' | 'readAt'>[] = [];

    // 1. Spending Pattern Analysis
    const spendingInsight = insightsService.analyzeSpendingPatterns(userId);
    if (spendingInsight) insights.push({ ...spendingInsight, id: '', read: false, createdAt: new Date().toISOString() } as FinancialInsight);

    // 2. Income Trend Analysis
    const incomeInsight = insightsService.analyzeIncomeTrends(userId);
    if (incomeInsight) insights.push({ ...incomeInsight, id: '', read: false, createdAt: new Date().toISOString() } as FinancialInsight);

    // 3. Budget Alerts
    const budgetInsights = insightsService.checkBudgetAlerts(userId);
    insights.push(...budgetInsights.map(insight => ({ ...insight, id: '', read: false, createdAt: new Date().toISOString() } as FinancialInsight)));

    // 4. Savings Opportunities
    const savingsInsight = insightsService.findSavingsOpportunities(userId);
    if (savingsInsight) insights.push({ ...savingsInsight, id: '', read: false, createdAt: new Date().toISOString() } as FinancialInsight);

    // 5. Cash Flow Warnings
    const cashFlowInsights = insightsService.checkCashFlow(userId);
    insights.push(...cashFlowInsights.map(insight => ({ ...insight, id: '', read: false, createdAt: new Date().toISOString() } as FinancialInsight)));

    // 6. Category Analysis
    const categoryInsight = insightsService.analyzeCategories(userId);
    if (categoryInsight) insights.push({ ...categoryInsight, id: '', read: false, createdAt: new Date().toISOString() } as FinancialInsight);

    // 7. Investment Recommendations
    const investmentInsight = insightsService.analyzeInvestments(userId);
    if (investmentInsight) insights.push({ ...investmentInsight, id: '', read: false, createdAt: new Date().toISOString() } as FinancialInsight);

    // 8. Anomaly Detection
    const anomalyInsights = insightsService.detectAnomalies(userId);
    insights.push(...anomalyInsights.map(insight => ({ ...insight, id: '', read: false, createdAt: new Date().toISOString() } as FinancialInsight)));

    // Save insights to database
    insights.forEach((insight) => {
      try {
        insightsService.create(insight);
      } catch (error) {
        console.error('Error saving insight:', error);
      }
    });

    return insights as FinancialInsight[];
  },

  analyzeSpendingPatterns: (userId: string): Omit<FinancialInsight, 'id' | 'read' | 'createdAt' | 'readAt'> | null => {
    const transactions = transactionService.getAll();
    const expenses = transactions.filter((t) => t.type === 'expense');
    
    if (expenses.length === 0) return null;

    // Calculate monthly average
    const monthlyTotals = new Map<string, number>();
    expenses.forEach((t) => {
      const month = new Date(t.date).toISOString().slice(0, 7);
      monthlyTotals.set(month, (monthlyTotals.get(month) || 0) + Number(t.amount));
    });

    const amounts = Array.from(monthlyTotals.values());
    const average = amounts.reduce((a, b) => a + b, 0) / amounts.length;
    const latest = amounts[amounts.length - 1] || 0;
    const change = latest - average;
    const changePercent = average > 0 ? (change / average) * 100 : 0;

    if (Math.abs(changePercent) > 20) {
      return {
        userId,
        type: 'spending_pattern',
        title: changePercent > 0 ? 'Increased Spending Detected' : 'Decreased Spending Detected',
        description: `Your spending ${changePercent > 0 ? 'increased' : 'decreased'} by ${Math.abs(changePercent).toFixed(1)}% compared to your average. This ${changePercent > 0 ? 'may' : 'could help you'} impact your savings goals.`,
        severity: changePercent > 30 ? 'warning' : 'info',
        amount: Math.abs(change),
        percentage: Math.abs(changePercent),
        actionable: true,
        actionUrl: '/reports',
        actionLabel: 'View Reports',
      };
    }

    return null;
  },

  analyzeIncomeTrends: (userId: string): Omit<FinancialInsight, 'id' | 'read' | 'createdAt' | 'readAt'> | null => {
    const transactions = transactionService.getAll();
    const income = transactions.filter((t) => t.type === 'income');
    
    if (income.length === 0) return null;

    const monthlyTotals = new Map<string, number>();
    income.forEach((t) => {
      const month = new Date(t.date).toISOString().slice(0, 7);
      monthlyTotals.set(month, (monthlyTotals.get(month) || 0) + Number(t.amount));
    });

    const amounts = Array.from(monthlyTotals.values());
    if (amounts.length < 2) return null;

    const trend = amounts[amounts.length - 1] - amounts[0];
    const trendPercent = amounts[0] > 0 ? (trend / amounts[0]) * 100 : 0;

    if (Math.abs(trendPercent) > 10) {
      return {
        userId,
        type: 'income_trend',
        title: trendPercent > 0 ? 'Positive Income Trend' : 'Declining Income Trend',
        description: `Your income has ${trendPercent > 0 ? 'increased' : 'decreased'} by ${Math.abs(trendPercent).toFixed(1)}% over the analyzed period.`,
        severity: trendPercent < -20 ? 'warning' : 'info',
        percentage: Math.abs(trendPercent),
        actionable: true,
        actionUrl: '/forecasting',
        actionLabel: 'View Forecasts',
      };
    }

    return null;
  },

  checkBudgetAlerts: (userId: string): Omit<FinancialInsight, 'id' | 'read' | 'createdAt' | 'readAt'>[] => {
    const insights: Omit<FinancialInsight, 'id' | 'read' | 'createdAt' | 'readAt'>[] = [];
    const transactions = transactionService.getAll();
    const expenses = transactions.filter((t) => t.type === 'expense');

    // Group by category
    const categoryTotals = new Map<string, number>();
    expenses.forEach((t) => {
      const category = t.category || 'Uncategorized';
      categoryTotals.set(category, (categoryTotals.get(category) || 0) + Number(t.amount));
    });

    // Simple budget check (assuming 80% of average as threshold)
    const averageExpense = expenses.reduce((sum, t) => sum + Number(t.amount), 0) / expenses.length;
    const budgetThreshold = averageExpense * 0.8;

    categoryTotals.forEach((total, category) => {
      if (total > budgetThreshold * 1.5) {
        insights.push({
          userId,
          type: 'budget_alert',
          title: `High Spending in ${category}`,
          description: `You've spent ${((total / budgetThreshold) * 100).toFixed(0)}% more than expected in ${category}. Consider reviewing your budget.`,
          severity: total > budgetThreshold * 2 ? 'critical' : 'warning',
          category,
          amount: total,
          percentage: ((total / budgetThreshold) * 100) - 100,
          actionable: true,
          actionUrl: '/reports',
          actionLabel: 'Review Budget',
        });
      }
    });

    return insights;
  },

  findSavingsOpportunities: (userId: string): Omit<FinancialInsight, 'id' | 'read' | 'createdAt' | 'readAt'> | null => {
    const transactions = transactionService.getAll();
    const expenses = transactions.filter((t) => t.type === 'expense');
    
    if (expenses.length === 0) return null;

    // Find recurring expenses
    const recurring = new Map<string, number[]>();
    expenses.forEach((t) => {
      const key = `${t.category || 'Uncategorized'}-${t.amount}`;
      if (!recurring.has(key)) {
        recurring.set(key, []);
      }
      recurring.get(key)!.push(Number(t.amount));
    });

    // Find opportunities (high recurring expenses)
    let maxRecurring = 0;
    let maxCategory = '';
    recurring.forEach((amounts, key) => {
      if (amounts.length >= 3) {
        const avg = amounts.reduce((a, b) => a + b, 0) / amounts.length;
        if (avg > maxRecurring) {
          maxRecurring = avg;
          maxCategory = key.split('-')[0];
        }
      }
    });

    if (maxRecurring > 100) {
      return {
        userId,
        type: 'savings_opportunity',
        title: 'Potential Savings Opportunity',
        description: `You have recurring expenses in ${maxCategory} averaging $${maxRecurring.toFixed(2)}. Consider reviewing for potential savings.`,
        severity: 'info',
        category: maxCategory,
        amount: maxRecurring,
        actionable: true,
        actionUrl: '/transactions',
        actionLabel: 'Review Transactions',
      };
    }

    return null;
  },

  checkCashFlow: (userId: string): Omit<FinancialInsight, 'id' | 'read' | 'createdAt' | 'readAt'>[] => {
    const insights: Omit<FinancialInsight, 'id' | 'read' | 'createdAt' | 'readAt'>[] = [];
    const transactions = transactionService.getAll();
    const wallets = walletService.getAll();

    // Calculate total balance
    const totalBalance = wallets.reduce((sum, w) => sum + Number(w.balance || 0), 0);

    // Calculate monthly income and expenses
    const now = new Date();
    const lastMonth = new Date(now);
    lastMonth.setMonth(lastMonth.getMonth() - 1);

    const recentTransactions = transactions.filter(
      (t) => new Date(t.date) >= lastMonth
    );

    const monthlyIncome = recentTransactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + Number(t.amount), 0);

    const monthlyExpenses = recentTransactions
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + Number(t.amount), 0);

    const netCashFlow = monthlyIncome - monthlyExpenses;

    // Low balance warning
    if (totalBalance < monthlyExpenses) {
      insights.push({
        userId,
        type: 'cash_flow_warning',
        title: 'Low Balance Alert',
        description: `Your current balance ($${totalBalance.toFixed(2)}) is below your monthly expenses ($${monthlyExpenses.toFixed(2)}). Consider increasing your income or reducing expenses.`,
        severity: 'critical',
        amount: totalBalance,
        actionable: true,
        actionUrl: '/wallets',
        actionLabel: 'View Wallets',
      });
    }

    // Negative cash flow
    if (netCashFlow < 0) {
      insights.push({
        userId,
        type: 'cash_flow_warning',
        title: 'Negative Cash Flow',
        description: `Your expenses exceed your income by $${Math.abs(netCashFlow).toFixed(2)} this month. This is unsustainable long-term.`,
        severity: 'warning',
        amount: Math.abs(netCashFlow),
        actionable: true,
        actionUrl: '/reports',
        actionLabel: 'View Reports',
      });
    }

    return insights;
  },

  analyzeCategories: (userId: string): Omit<FinancialInsight, 'id' | 'read' | 'createdAt' | 'readAt'> | null => {
    const transactions = transactionService.getAll();
    const expenses = transactions.filter((t) => t.type === 'expense');
    
    if (expenses.length === 0) return null;

    const categoryTotals = new Map<string, number>();
    expenses.forEach((t) => {
      const category = t.category || 'Uncategorized';
      categoryTotals.set(category, (categoryTotals.get(category) || 0) + Number(t.amount));
    });

    const total = Array.from(categoryTotals.values()).reduce((a, b) => a + b, 0);
    const topCategory = Array.from(categoryTotals.entries())
      .sort((a, b) => b[1] - a[1])[0];

    if (topCategory && topCategory[1] / total > 0.4) {
      return {
        userId,
        type: 'category_analysis',
        title: `Top Spending Category: ${topCategory[0]}`,
        description: `${topCategory[0]} accounts for ${((topCategory[1] / total) * 100).toFixed(1)}% of your total expenses.`,
        severity: 'info',
        category: topCategory[0],
        percentage: (topCategory[1] / total) * 100,
        actionable: true,
        actionUrl: '/reports',
        actionLabel: 'View Category Breakdown',
      };
    }

    return null;
  },

  analyzeInvestments: (userId: string): Omit<FinancialInsight, 'id' | 'read' | 'createdAt' | 'readAt'> | null => {
    const investments = investmentService.getAll();
    
    if (investments.length === 0) {
      return {
        userId,
        type: 'investment_recommendation',
        title: 'Start Investing',
        description: 'You don\'t have any investments yet. Consider starting an investment portfolio to grow your wealth.',
        severity: 'info',
        actionable: true,
        actionUrl: '/investments',
        actionLabel: 'View Investments',
      };
    }

    // Calculate total portfolio value
    const totalValue = investments.reduce((sum, inv) => {
      const currentValue = (inv.currentPrice || inv.purchasePrice) * inv.quantity;
      return sum + currentValue;
    }, 0);

    // Calculate total gain/loss
      const totalCost = investments.reduce((sum, inv) => sum + inv.purchasePrice * inv.quantity, 0);
    const gainLoss = totalValue - totalCost;
    const gainLossPercent = totalCost > 0 ? (gainLoss / totalCost) * 100 : 0;

    if (gainLossPercent < -10) {
      return {
        userId,
        type: 'investment_recommendation',
        title: 'Portfolio Performance Alert',
        description: `Your portfolio is down ${Math.abs(gainLossPercent).toFixed(1)}%. Consider reviewing your investment strategy.`,
        severity: 'warning',
        percentage: Math.abs(gainLossPercent),
        actionable: true,
        actionUrl: '/investments',
        actionLabel: 'Review Portfolio',
      };
    }

    return null;
  },

  detectAnomalies: (userId: string): Omit<FinancialInsight, 'id' | 'read' | 'createdAt' | 'readAt'>[] => {
    const insights: Omit<FinancialInsight, 'id' | 'read' | 'createdAt' | 'readAt'>[] = [];
    const transactions = transactionService.getAll();
    const expenses = transactions.filter((t) => t.type === 'expense');
    
    if (expenses.length < 3) return insights;

    // Calculate average and standard deviation
    const amounts = expenses.map((t) => Number(t.amount));
    const average = amounts.reduce((a, b) => a + b, 0) / amounts.length;
    const variance = amounts.reduce((sum, amount) => sum + Math.pow(amount - average, 2), 0) / amounts.length;
    const stdDev = Math.sqrt(variance);

    // Find anomalies (transactions > 2 standard deviations)
    expenses.forEach((t) => {
      if (Number(t.amount) > average + 2 * stdDev) {
        insights.push({
          userId,
          type: 'anomaly_detection',
          title: 'Unusual Transaction Detected',
          description: `A transaction of $${Number(t.amount).toFixed(2)} in ${t.category || 'Uncategorized'} is significantly higher than your average spending.`,
          severity: 'warning',
          amount: Number(t.amount),
          category: t.category,
          metadata: { transactionId: t.id },
          actionable: true,
          actionUrl: '/activity',
          actionLabel: 'View Transaction',
        });
      }
    });

    return insights;
  },
};


