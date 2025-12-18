import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';

// Get the database path
const dbPath = path.join(process.cwd(), 'data', 'business-dashboard.db');

// Ensure the data directory exists
const dataDir = path.dirname(dbPath);
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// Initialize database (singleton pattern for Next.js)
let dbInstance: Database.Database | null = null;

function getDatabase(): Database.Database {
  if (!dbInstance) {
    dbInstance = new Database(dbPath);
    // Enable foreign keys
    dbInstance.pragma('foreign_keys = ON');
    
    // Create tables
    dbInstance.exec(`
  CREATE TABLE IF NOT EXISTS wallets (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    type TEXT NOT NULL CHECK(type IN ('checking', 'savings', 'investment', 'credit', 'crypto', 'business')),
    status TEXT NOT NULL CHECK(status IN ('active', 'inactive', 'frozen', 'closed')),
    balance TEXT NOT NULL,
    currency TEXT NOT NULL DEFAULT 'USD',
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

