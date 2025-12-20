import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';

// Get the database path
// On Vercel, use /tmp directory (writable but ephemeral)
// In production, you should use a proper database (Postgres, Turso, etc.)
const isVercel = process.env.VERCEL === '1' || process.env.VERCEL_ENV;
const dbPath = isVercel
  ? path.join('/tmp', 'business-dashboard.db')
  : path.join(process.cwd(), 'data', 'business-dashboard.db');

// Ensure the data directory exists (only for local development)
if (!isVercel) {
  const dataDir = path.dirname(dbPath);
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
}

// Initialize database (singleton pattern for Next.js)
let dbInstance: Database.Database | null = null;

function getDatabase(): Database.Database {
  if (!dbInstance) {
    try {
      // Ensure /tmp directory exists on Vercel
      if (isVercel && !fs.existsSync('/tmp')) {
        fs.mkdirSync('/tmp', { recursive: true });
      }
      dbInstance = new Database(dbPath);
      // Enable foreign keys
      dbInstance.pragma('foreign_keys = ON');
    } catch (error) {
      console.error('Database initialization error:', error);
      if (isVercel) {
        console.error('⚠️  SQLite on Vercel is not recommended for production.');
        console.error('Please use Vercel Postgres or Turso. See VERCEL_DEPLOYMENT.md for details.');
      }
      throw error;
    }
    
    // Create tables
    dbInstance.exec(`
  CREATE TABLE IF NOT EXISTS wallets (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    type TEXT NOT NULL CHECK(type IN ('checking', 'savings', 'investment', 'credit', 'crypto', 'business')),
    status TEXT NOT NULL CHECK(status IN ('active', 'inactive', 'frozen', 'closed')),
    balance TEXT NOT NULL,
    balanceInBaseCurrency REAL,
    currency TEXT NOT NULL DEFAULT 'USD',
    exchangeRate REAL DEFAULT 1.0,
    accountNumber TEXT,
    bankName TEXT,
    cardNumber TEXT,
    expiryDate TEXT,
    holderName TEXT,
    icon TEXT,
    color TEXT,
    transactions INTEGER DEFAULT 0,
    lastTransaction TEXT,
    createdAt TEXT NOT NULL DEFAULT (datetime('now')),
    updatedAt TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS transactions (
    id TEXT PRIMARY KEY,
    walletId TEXT,
    name TEXT NOT NULL,
    status TEXT NOT NULL CHECK(status IN ('Completed', 'Pending', 'Disciplined', 'Failed', 'Processing')),
    date TEXT NOT NULL,
    amount TEXT NOT NULL,
    type TEXT CHECK(type IN ('income', 'expense')),
    category TEXT,
    createdAt TEXT NOT NULL DEFAULT (datetime('now')),
    updatedAt TEXT NOT NULL DEFAULT (datetime('now')),
    FOREIGN KEY (walletId) REFERENCES wallets(id) ON DELETE SET NULL
  );

  CREATE TABLE IF NOT EXISTS summary_data (
    id TEXT PRIMARY KEY,
    period TEXT NOT NULL CHECK(period IN ('weekly', 'monthly')),
    name TEXT NOT NULL,
    income REAL NOT NULL,
    paid REAL NOT NULL,
    expenses REAL,
    savings REAL,
    createdAt TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS summary_metrics (
    id TEXT PRIMARY KEY,
    label TEXT NOT NULL,
    value TEXT NOT NULL,
    trend REAL NOT NULL,
    trendPositive INTEGER NOT NULL DEFAULT 1,
    createdAt TEXT NOT NULL DEFAULT (datetime('now')),
    updatedAt TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS average_cards (
    id TEXT PRIMARY KEY,
    label TEXT NOT NULL,
    value TEXT NOT NULL,
    trend REAL NOT NULL,
    trendPositive INTEGER NOT NULL DEFAULT 1,
    period TEXT NOT NULL,
    createdAt TEXT NOT NULL DEFAULT (datetime('now')),
    updatedAt TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS activity_data (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    value TEXT NOT NULL,
    trend TEXT NOT NULL,
    trendPositive INTEGER NOT NULL DEFAULT 1,
    chartData TEXT NOT NULL,
    createdAt TEXT NOT NULL DEFAULT (datetime('now')),
    updatedAt TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS settings (
    id TEXT PRIMARY KEY,
    sectionId TEXT NOT NULL,
    settingId TEXT NOT NULL,
    label TEXT NOT NULL,
    description TEXT,
    value TEXT NOT NULL,
    type TEXT NOT NULL CHECK(type IN ('boolean', 'string', 'number')),
    createdAt TEXT NOT NULL DEFAULT (datetime('now')),
    updatedAt TEXT NOT NULL DEFAULT (datetime('now')),
    UNIQUE(sectionId, settingId)
  );

  CREATE TABLE IF NOT EXISTS business_prompts (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    icon TEXT,
    type TEXT NOT NULL CHECK(type IN ('question', 'tip', 'reminder', 'achievement')),
    actionLabel TEXT,
    priority TEXT CHECK(priority IN ('high', 'medium', 'low')),
    createdAt TEXT NOT NULL DEFAULT (datetime('now')),
    updatedAt TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS activity_items (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    type TEXT NOT NULL CHECK(type IN ('transaction', 'payment', 'investment', 'expense', 'income', 'transfer', 'subscription')),
    status TEXT NOT NULL CHECK(status IN ('completed', 'pending', 'failed', 'processing')),
    amount TEXT NOT NULL,
    date TEXT NOT NULL,
    time TEXT NOT NULL,
    category TEXT,
    icon TEXT,
    createdAt TEXT NOT NULL DEFAULT (datetime('now')),
    updatedAt TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS saved_reports (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    type TEXT NOT NULL CHECK(type IN ('income_expense', 'cash_flow', 'category_breakdown', 'profit_loss', 'custom')),
    dateRange TEXT NOT NULL,
    filters TEXT,
    createdAt TEXT NOT NULL DEFAULT (datetime('now')),
    updatedAt TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS receipts (
    id TEXT PRIMARY KEY,
    transactionId TEXT,
    fileName TEXT NOT NULL,
    filePath TEXT NOT NULL,
    fileSize INTEGER,
    mimeType TEXT,
    uploadDate TEXT NOT NULL DEFAULT (datetime('now')),
    description TEXT,
    amount TEXT,
    merchant TEXT,
    category TEXT,
    tags TEXT,
    createdAt TEXT NOT NULL DEFAULT (datetime('now')),
    updatedAt TEXT NOT NULL DEFAULT (datetime('now')),
    FOREIGN KEY (transactionId) REFERENCES transactions(id) ON DELETE SET NULL
  );

  CREATE TABLE IF NOT EXISTS investments (
    id TEXT PRIMARY KEY,
    walletId TEXT,
    name TEXT NOT NULL,
    symbol TEXT,
    type TEXT NOT NULL CHECK(type IN ('stock', 'crypto', 'bond', 'mutual_fund', 'etf', 'other')),
    quantity REAL NOT NULL DEFAULT 0,
    purchasePrice REAL NOT NULL,
    currentPrice REAL,
    purchaseDate TEXT NOT NULL,
    totalValue REAL NOT NULL,
    totalCost REAL NOT NULL,
    gainLoss REAL DEFAULT 0,
    gainLossPercent REAL DEFAULT 0,
    notes TEXT,
    createdAt TEXT NOT NULL DEFAULT (datetime('now')),
    updatedAt TEXT NOT NULL DEFAULT (datetime('now')),
    FOREIGN KEY (walletId) REFERENCES wallets(id) ON DELETE SET NULL
  );

  CREATE TABLE IF NOT EXISTS portfolio_snapshots (
    id TEXT PRIMARY KEY,
    date TEXT NOT NULL,
    totalValue REAL NOT NULL,
    totalCost REAL NOT NULL,
    totalGainLoss REAL NOT NULL,
    totalGainLossPercent REAL NOT NULL,
    assetAllocation TEXT,
    createdAt TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS tags (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL UNIQUE,
    color TEXT NOT NULL DEFAULT '#f97316',
    description TEXT,
    createdAt TEXT NOT NULL DEFAULT (datetime('now')),
    updatedAt TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS entity_tags (
    id TEXT PRIMARY KEY,
    entityType TEXT NOT NULL CHECK(entityType IN ('transaction', 'wallet', 'activity', 'receipt', 'investment')),
    entityId TEXT NOT NULL,
    tagId TEXT NOT NULL,
    createdAt TEXT NOT NULL DEFAULT (datetime('now')),
    FOREIGN KEY (tagId) REFERENCES tags(id) ON DELETE CASCADE,
    UNIQUE(entityType, entityId, tagId)
  );

  CREATE TABLE IF NOT EXISTS notifications (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    message TEXT NOT NULL,
    type TEXT NOT NULL CHECK(type IN ('info', 'success', 'warning', 'error', 'transaction', 'wallet', 'investment', 'reminder')),
    priority TEXT NOT NULL CHECK(priority IN ('low', 'medium', 'high', 'urgent')) DEFAULT 'medium',
    read INTEGER NOT NULL DEFAULT 0,
    actionUrl TEXT,
    actionLabel TEXT,
    metadata TEXT,
    createdAt TEXT NOT NULL DEFAULT (datetime('now')),
    readAt TEXT
  );

  CREATE TABLE IF NOT EXISTS notification_preferences (
    id TEXT PRIMARY KEY,
    userId TEXT NOT NULL DEFAULT 'default',
    emailEnabled INTEGER NOT NULL DEFAULT 1,
    pushEnabled INTEGER NOT NULL DEFAULT 1,
    transactionNotifications INTEGER NOT NULL DEFAULT 1,
    walletNotifications INTEGER NOT NULL DEFAULT 1,
    investmentNotifications INTEGER NOT NULL DEFAULT 1,
    reminderNotifications INTEGER NOT NULL DEFAULT 1,
    marketingNotifications INTEGER NOT NULL DEFAULT 0,
    createdAt TEXT NOT NULL DEFAULT (datetime('now')),
    updatedAt TEXT NOT NULL DEFAULT (datetime('now')),
    UNIQUE(userId)
  );

  CREATE TABLE IF NOT EXISTS dashboard_widgets (
    id TEXT PRIMARY KEY,
    userId TEXT NOT NULL DEFAULT 'default',
    widgetType TEXT NOT NULL CHECK(widgetType IN ('summary', 'transactions', 'wallets', 'investments', 'charts', 'activity', 'reports', 'custom')),
    position INTEGER NOT NULL,
    size TEXT NOT NULL CHECK(size IN ('small', 'medium', 'large', 'full')) DEFAULT 'medium',
    config TEXT,
    visible INTEGER NOT NULL DEFAULT 1,
    createdAt TEXT NOT NULL DEFAULT (datetime('now')),
    updatedAt TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS dashboard_layouts (
    id TEXT PRIMARY KEY,
    userId TEXT NOT NULL DEFAULT 'default',
    name TEXT NOT NULL,
    isDefault INTEGER NOT NULL DEFAULT 0,
    layout TEXT NOT NULL,
    createdAt TEXT NOT NULL DEFAULT (datetime('now')),
    updatedAt TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS forecasts (
    id TEXT PRIMARY KEY,
    userId TEXT NOT NULL DEFAULT 'default',
    name TEXT NOT NULL,
    type TEXT NOT NULL CHECK(type IN ('income', 'expense', 'cash_flow', 'budget', 'scenario')),
    period TEXT NOT NULL CHECK(period IN ('weekly', 'monthly', 'quarterly', 'yearly')),
    startDate TEXT NOT NULL,
    endDate TEXT NOT NULL,
    baseAmount REAL NOT NULL,
    growthRate REAL DEFAULT 0,
    assumptions TEXT,
    projections TEXT NOT NULL,
    createdAt TEXT NOT NULL DEFAULT (datetime('now')),
    updatedAt TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS forecast_scenarios (
    id TEXT PRIMARY KEY,
    forecastId TEXT NOT NULL,
    name TEXT NOT NULL,
    description TEXT,
    assumptions TEXT,
    projections TEXT NOT NULL,
    createdAt TEXT NOT NULL DEFAULT (datetime('now')),
    FOREIGN KEY (forecastId) REFERENCES forecasts(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS financial_insights (
    id TEXT PRIMARY KEY,
    userId TEXT NOT NULL DEFAULT 'default',
    type TEXT NOT NULL CHECK(type IN ('spending_pattern', 'income_trend', 'budget_alert', 'savings_opportunity', 'investment_recommendation', 'cash_flow_warning', 'category_analysis', 'anomaly_detection')),
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    severity TEXT NOT NULL CHECK(severity IN ('info', 'warning', 'critical')) DEFAULT 'info',
    category TEXT,
    amount REAL,
    percentage REAL,
    metadata TEXT,
    actionable INTEGER NOT NULL DEFAULT 0,
    actionUrl TEXT,
    actionLabel TEXT,
    read INTEGER NOT NULL DEFAULT 0,
    createdAt TEXT NOT NULL DEFAULT (datetime('now')),
    readAt TEXT
  );

  CREATE TABLE IF NOT EXISTS integrations (
    id TEXT PRIMARY KEY,
    userId TEXT NOT NULL DEFAULT 'default',
    name TEXT NOT NULL,
    type TEXT NOT NULL CHECK(type IN ('banking', 'accounting', 'payment', 'storage', 'email', 'other')),
    provider TEXT NOT NULL,
    status TEXT NOT NULL CHECK(status IN ('active', 'inactive', 'error', 'pending')) DEFAULT 'pending',
    config TEXT NOT NULL,
    credentials TEXT,
    lastSync TEXT,
    syncFrequency TEXT CHECK(syncFrequency IN ('manual', 'hourly', 'daily', 'weekly')) DEFAULT 'manual',
    metadata TEXT,
    createdAt TEXT NOT NULL DEFAULT (datetime('now')),
    updatedAt TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS integration_logs (
    id TEXT PRIMARY KEY,
    integrationId TEXT NOT NULL,
    type TEXT NOT NULL CHECK(type IN ('sync', 'error', 'webhook', 'auth')),
    status TEXT NOT NULL CHECK(status IN ('success', 'failed', 'pending')),
    message TEXT,
    data TEXT,
    createdAt TEXT NOT NULL DEFAULT (datetime('now')),
    FOREIGN KEY (integrationId) REFERENCES integrations(id) ON DELETE CASCADE
  );
    `);
  }
  return dbInstance;
}

// Helper function to get database instance
export function getDb() {
  return getDatabase();
}

// Close database connection (useful for cleanup)
export function closeDb() {
  if (dbInstance) {
    dbInstance.close();
    dbInstance = null;
  }
}

// Export the database instance
const db = getDatabase();
export default db;

