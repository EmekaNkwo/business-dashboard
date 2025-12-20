import db from './db';

export interface Investment {
  id: string;
  walletId?: string;
  name: string;
  symbol?: string;
  type: 'stock' | 'crypto' | 'bond' | 'mutual_fund' | 'etf' | 'other';
  quantity: number;
  purchasePrice: number;
  currentPrice?: number;
  purchaseDate: string;
  totalValue: number;
  totalCost: number;
  gainLoss: number;
  gainLossPercent: number;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface PortfolioSnapshot {
  id: string;
  date: string;
  totalValue: number;
  totalCost: number;
  totalGainLoss: number;
  totalGainLossPercent: number;
  assetAllocation?: Record<string, number>;
  createdAt: string;
}

export interface AssetAllocation {
  type: string;
  value: number;
  percentage: number;
  count: number;
}

export const investmentService = {
  getAll: (): Investment[] => {
    const stmt = db.prepare('SELECT * FROM investments ORDER BY purchaseDate DESC');
    return stmt.all() as Investment[];
  },

  getById: (id: string): Investment | undefined => {
    const stmt = db.prepare('SELECT * FROM investments WHERE id = ?');
    return stmt.get(id) as Investment | undefined;
  },

  getByWalletId: (walletId: string): Investment[] => {
    const stmt = db.prepare('SELECT * FROM investments WHERE walletId = ? ORDER BY purchaseDate DESC');
    return stmt.all(walletId) as Investment[];
  },

  getByType: (type: Investment['type']): Investment[] => {
    const stmt = db.prepare('SELECT * FROM investments WHERE type = ? ORDER BY purchaseDate DESC');
    return stmt.all(type) as Investment[];
  },

  create: (investment: Omit<Investment, 'id' | 'createdAt' | 'updatedAt' | 'totalValue' | 'totalCost' | 'gainLoss' | 'gainLossPercent'> & { id?: string }): Investment => {
    const id = investment.id || `inv-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const totalCost = investment.quantity * investment.purchasePrice;
    const currentPrice = investment.currentPrice || investment.purchasePrice;
    const totalValue = investment.quantity * currentPrice;
    const gainLoss = totalValue - totalCost;
    const gainLossPercent = totalCost > 0 ? (gainLoss / totalCost) * 100 : 0;

    const stmt = db.prepare(`
      INSERT INTO investments (
        id, walletId, name, symbol, type, quantity, purchasePrice, currentPrice,
        purchaseDate, totalValue, totalCost, gainLoss, gainLossPercent, notes
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    stmt.run(
      id,
      investment.walletId || null,
      investment.name,
      investment.symbol || null,
      investment.type,
      investment.quantity,
      investment.purchasePrice,
      currentPrice,
      investment.purchaseDate,
      totalValue,
      totalCost,
      gainLoss,
      gainLossPercent,
      investment.notes || null
    );

    return investmentService.getById(id)!;
  },

  update: (id: string, updates: Partial<Investment>): Investment => {
    const existing = investmentService.getById(id);
    if (!existing) throw new Error('Investment not found');

    const quantity = updates.quantity !== undefined ? updates.quantity : existing.quantity;
    const purchasePrice = updates.purchasePrice !== undefined ? updates.purchasePrice : existing.purchasePrice;
    const currentPrice = updates.currentPrice !== undefined ? updates.currentPrice : (updates.currentPrice === null ? null : existing.currentPrice || existing.purchasePrice);

    const totalCost = quantity * purchasePrice;
    const totalValue = quantity * (currentPrice || purchasePrice);
    const gainLoss = totalValue - totalCost;
    const gainLossPercent = totalCost > 0 ? (gainLoss / totalCost) * 100 : 0;

    const fields: string[] = [];
    const values: any[] = [];

    Object.entries(updates).forEach(([key, value]) => {
      if (key !== 'id' && key !== 'createdAt' && key !== 'updatedAt' && 
          key !== 'totalValue' && key !== 'totalCost' && key !== 'gainLoss' && key !== 'gainLossPercent' &&
          value !== undefined) {
        fields.push(`${key} = ?`);
        values.push(value);
      }
    });

    fields.push('totalValue = ?', 'totalCost = ?', 'gainLoss = ?', 'gainLossPercent = ?', 'updatedAt = datetime("now")');
    values.push(totalValue, totalCost, gainLoss, gainLossPercent, id);

    const stmt = db.prepare(`UPDATE investments SET ${fields.join(', ')} WHERE id = ?`);
    stmt.run(...values);

    return investmentService.getById(id)!;
  },

  delete: (id: string): void => {
    const stmt = db.prepare('DELETE FROM investments WHERE id = ?');
    stmt.run(id);
  },

  getPortfolioSummary: () => {
    const investments = investmentService.getAll();
    
    const totalValue = investments.reduce((sum, inv) => sum + inv.totalValue, 0);
    const totalCost = investments.reduce((sum, inv) => sum + inv.totalCost, 0);
    const totalGainLoss = totalValue - totalCost;
    const totalGainLossPercent = totalCost > 0 ? (totalGainLoss / totalCost) * 100 : 0;

    return {
      totalValue,
      totalCost,
      totalGainLoss,
      totalGainLossPercent,
      count: investments.length,
    };
  },

  getAssetAllocation: (): AssetAllocation[] => {
    const investments = investmentService.getAll();
    const totalValue = investments.reduce((sum, inv) => sum + inv.totalValue, 0);

    const typeMap = new Map<string, { value: number; count: number }>();

    investments.forEach((inv) => {
      const existing = typeMap.get(inv.type) || { value: 0, count: 0 };
      typeMap.set(inv.type, {
        value: existing.value + inv.totalValue,
        count: existing.count + 1,
      });
    });

    return Array.from(typeMap.entries())
      .map(([type, data]) => ({
        type: type.replace('_', ' ').replace(/\b\w/g, (l) => l.toUpperCase()),
        value: data.value,
        percentage: totalValue > 0 ? (data.value / totalValue) * 100 : 0,
        count: data.count,
      }))
      .sort((a, b) => b.value - a.value);
  },
};

export const portfolioSnapshotService = {
  create: (): PortfolioSnapshot => {
    const summary = investmentService.getPortfolioSummary();
    const assetAllocation = investmentService.getAssetAllocation();
    
    const allocationMap: Record<string, number> = {};
    assetAllocation.forEach((alloc) => {
      allocationMap[alloc.type] = alloc.percentage;
    });

    const id = `snapshot-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const stmt = db.prepare(`
      INSERT INTO portfolio_snapshots (
        id, date, totalValue, totalCost, totalGainLoss, totalGainLossPercent, assetAllocation
      ) VALUES (?, ?, ?, ?, ?, ?, ?)
    `);

    stmt.run(
      id,
      new Date().toISOString().split('T')[0],
      summary.totalValue,
      summary.totalCost,
      summary.totalGainLoss,
      summary.totalGainLossPercent,
      JSON.stringify(allocationMap)
    );

    return portfolioSnapshotService.getById(id)!;
  },

  getById: (id: string): PortfolioSnapshot | undefined => {
    const stmt = db.prepare('SELECT * FROM portfolio_snapshots WHERE id = ?');
    const row = stmt.get(id) as any;
    if (!row) return undefined;
    return {
      ...row,
      assetAllocation: row.assetAllocation ? JSON.parse(row.assetAllocation) : {},
    };
  },

  getAll: (limit?: number): PortfolioSnapshot[] => {
    let query = 'SELECT * FROM portfolio_snapshots ORDER BY date DESC';
    if (limit) query += ` LIMIT ${limit}`;
    const stmt = db.prepare(query);
    const rows = stmt.all() as any[];
    return rows.map((row) => ({
      ...row,
      assetAllocation: row.assetAllocation ? JSON.parse(row.assetAllocation) : {},
    }));
  },
};


