import db from './db';
import { transactionService } from './db-service';

export interface Forecast {
  id: string;
  userId: string;
  name: string;
  type: 'income' | 'expense' | 'cash_flow' | 'budget' | 'scenario';
  period: 'weekly' | 'monthly' | 'quarterly' | 'yearly';
  startDate: string;
  endDate: string;
  baseAmount: number;
  growthRate: number;
  assumptions?: Record<string, any>;
  projections: Projection[];
  createdAt: string;
  updatedAt: string;
}

export interface Projection {
  date: string;
  amount: number;
  cumulative?: number;
}

export interface ForecastScenario {
  id: string;
  forecastId: string;
  name: string;
  description?: string;
  assumptions?: Record<string, any>;
  projections: Projection[];
  createdAt: string;
}

export const forecastingService = {
  // Forecast CRUD
  getAll: (userId: string = 'default'): Forecast[] => {
    const stmt = db.prepare('SELECT * FROM forecasts WHERE userId = ? ORDER BY createdAt DESC');
    const rows = stmt.all(userId) as any[];
    return rows.map((row) => ({
      ...row,
      assumptions: row.assumptions ? JSON.parse(row.assumptions) : undefined,
      projections: JSON.parse(row.projections),
    }));
  },

  getById: (id: string): Forecast | undefined => {
    const stmt = db.prepare('SELECT * FROM forecasts WHERE id = ?');
    const row = stmt.get(id) as any;
    if (!row) return undefined;
    return {
      ...row,
      assumptions: row.assumptions ? JSON.parse(row.assumptions) : undefined,
      projections: JSON.parse(row.projections),
    };
  },

  create: (forecast: Omit<Forecast, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }): Forecast => {
    const id = forecast.id || `forecast-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const stmt = db.prepare(`
      INSERT INTO forecasts (
        id, userId, name, type, period, startDate, endDate,
        baseAmount, growthRate, assumptions, projections
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    stmt.run(
      id,
      forecast.userId,
      forecast.name,
      forecast.type,
      forecast.period,
      forecast.startDate,
      forecast.endDate,
      forecast.baseAmount,
      forecast.growthRate || 0,
      forecast.assumptions ? JSON.stringify(forecast.assumptions) : null,
      JSON.stringify(forecast.projections)
    );

    return forecastingService.getById(id)!;
  },

  update: (id: string, updates: Partial<Forecast>): Forecast | undefined => {
    const fields: string[] = [];
    const values: any[] = [];

    Object.entries(updates).forEach(([key, value]) => {
      if (key !== 'id' && key !== 'createdAt' && value !== undefined) {
        if (key === 'assumptions') {
          fields.push(`${key} = ?`);
          values.push(JSON.stringify(value));
        } else if (key === 'projections') {
          fields.push(`${key} = ?`);
          values.push(JSON.stringify(value));
        } else {
          fields.push(`${key} = ?`);
          values.push(value);
        }
      }
    });

    if (fields.length === 0) {
      return forecastingService.getById(id);
    }

    fields.push('updatedAt = datetime("now")');
    values.push(id);

    const stmt = db.prepare(`UPDATE forecasts SET ${fields.join(', ')} WHERE id = ?`);
    stmt.run(...values);

    return forecastingService.getById(id);
  },

  delete: (id: string): void => {
    const stmt = db.prepare('DELETE FROM forecasts WHERE id = ?');
    stmt.run(id);
  },

  // Forecasting calculations
  generateProjections: (
    baseAmount: number,
    growthRate: number,
    startDate: string,
    endDate: string,
    period: Forecast['period']
  ): Projection[] => {
    const projections: Projection[] = [];
    const start = new Date(startDate);
    const end = new Date(endDate);
    let currentDate = new Date(start);
    let cumulative = 0;

    const getPeriodIncrement = () => {
      switch (period) {
        case 'weekly':
          return 7;
        case 'monthly':
          return 30;
        case 'quarterly':
          return 90;
        case 'yearly':
          return 365;
        default:
          return 30;
      }
    };

    let currentAmount = baseAmount;
    const increment = getPeriodIncrement();

    while (currentDate <= end) {
      cumulative += currentAmount;
      projections.push({
        date: currentDate.toISOString().split('T')[0],
        amount: currentAmount,
        cumulative,
      });

      // Apply growth rate
      currentAmount = currentAmount * (1 + growthRate / 100);
      currentDate.setDate(currentDate.getDate() + increment);
    }

    return projections;
  },

  calculateCashFlowForecast: (
    incomeForecast: Forecast,
    expenseForecast: Forecast
  ): Projection[] => {
    const incomeProjections = incomeForecast.projections;
    const expenseProjections = expenseForecast.projections;
    const cashFlow: Projection[] = [];

    // Match projections by date
    const projectionMap = new Map<string, { income: number; expense: number }>();

    incomeProjections.forEach((p) => {
      const existing = projectionMap.get(p.date) || { income: 0, expense: 0 };
      existing.income = p.amount;
      projectionMap.set(p.date, existing);
    });

    expenseProjections.forEach((p) => {
      const existing = projectionMap.get(p.date) || { income: 0, expense: 0 };
      existing.expense = p.amount;
      projectionMap.set(p.date, existing);
    });

    let cumulative = 0;
    const sortedDates = Array.from(projectionMap.keys()).sort();

    sortedDates.forEach((date) => {
      const { income, expense } = projectionMap.get(date)!;
      const netCashFlow = income - expense;
      cumulative += netCashFlow;

      cashFlow.push({
        date,
        amount: netCashFlow,
        cumulative,
      });
    });

    return cashFlow;
  },

  // Scenarios
  getScenarios: (forecastId: string): ForecastScenario[] => {
    const stmt = db.prepare('SELECT * FROM forecast_scenarios WHERE forecastId = ? ORDER BY createdAt DESC');
    const rows = stmt.all(forecastId) as any[];
    return rows.map((row) => ({
      ...row,
      assumptions: row.assumptions ? JSON.parse(row.assumptions) : undefined,
      projections: JSON.parse(row.projections),
    }));
  },

  createScenario: (scenario: Omit<ForecastScenario, 'id' | 'createdAt'> & { id?: string }): ForecastScenario => {
    const id = scenario.id || `scenario-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const stmt = db.prepare(`
      INSERT INTO forecast_scenarios (
        id, forecastId, name, description, assumptions, projections
      ) VALUES (?, ?, ?, ?, ?, ?)
    `);

    stmt.run(
      id,
      scenario.forecastId,
      scenario.name,
      scenario.description || null,
      scenario.assumptions ? JSON.stringify(scenario.assumptions) : null,
      JSON.stringify(scenario.projections)
    );

    const stmt2 = db.prepare('SELECT * FROM forecast_scenarios WHERE id = ?');
    const row = stmt2.get(id) as any;
    return {
      ...row,
      assumptions: row.assumptions ? JSON.parse(row.assumptions) : undefined,
      projections: JSON.parse(row.projections),
    };
  },

  deleteScenario: (id: string): void => {
    const stmt = db.prepare('DELETE FROM forecast_scenarios WHERE id = ?');
    stmt.run(id);
  },

  // Historical data analysis for forecasting
  analyzeHistoricalTrend: (
    type: 'income' | 'expense',
    months: number = 12
  ): { average: number; trend: number; growthRate: number } => {
    const transactions = transactionService.getAll();
    const now = new Date();
    const cutoffDate = new Date(now);
    cutoffDate.setMonth(cutoffDate.getMonth() - months);

    const relevantTransactions = transactions.filter((t) => {
      const tDate = new Date(t.date);
      return (
        tDate >= cutoffDate &&
        t.type === (type === 'income' ? 'income' : 'expense')
      );
    });

    if (relevantTransactions.length === 0) {
      return { average: 0, trend: 0, growthRate: 0 };
    }

    // Group by month
    const monthlyTotals = new Map<string, number>();
    relevantTransactions.forEach((t) => {
      const monthKey = new Date(t.date).toISOString().slice(0, 7);
      monthlyTotals.set(monthKey, (monthlyTotals.get(monthKey) || 0) + Number(t.amount));
    });

    const amounts = Array.from(monthlyTotals.values());
    const average = amounts.reduce((a, b) => a + b, 0) / amounts.length;

    // Calculate trend (simple linear regression)
    let trend = 0;
    if (amounts.length > 1) {
      const n = amounts.length;
      const sumX = (n * (n - 1)) / 2;
      const sumY = amounts.reduce((a, b) => a + b, 0);
      const sumXY = amounts.reduce((sum, y, i) => sum + i * y, 0);
      const sumX2 = (n * (n - 1) * (2 * n - 1)) / 6;
      trend = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
    }

    // Calculate growth rate
    const firstMonth = amounts[0];
    const lastMonth = amounts[amounts.length - 1];
    const growthRate = firstMonth > 0 ? ((lastMonth - firstMonth) / firstMonth) * 100 : 0;

    return { average, trend, growthRate };
  },
};


