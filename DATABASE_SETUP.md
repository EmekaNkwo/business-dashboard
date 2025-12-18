# Database Setup Guide

This application uses Zustand for state management and SQLite (better-sqlite3) for data persistence.

## Initial Setup

1. **Install dependencies** (already done):
   ```bash
   npm install zustand better-sqlite3 @types/better-sqlite3
   ```

2. **Seed the database** with initial data:
   
   You can seed the database in two ways:
   
   **Option A: Using the API endpoint** (Recommended)
   ```bash
   # Start your development server
   npm run dev
   
   # In another terminal, call the seed endpoint
   curl -X POST http://localhost:3000/api/seed
   ```
   
   **Option B: Using a script** (if you have ts-node installed)
   ```bash
   npx ts-node scripts/seed-db.ts
   ```

## Database Location

The SQLite database is stored at:
```
/data/business-dashboard.db
```

This directory is automatically created when the application first runs and is excluded from git (see `.gitignore`).

## Database Schema

The database includes the following tables:
- `wallets` - Stores wallet/account information
- `transactions` - Stores transaction records (linked to wallets)
- `summary_data` - Stores weekly/monthly summary chart data
- `summary_metrics` - Stores summary metric cards data
- `average_cards` - Stores average card data
- `activity_data` - Stores activity section data
- `settings` - Stores application settings

## State Management

The application uses Zustand stores located in `/src/store/`:
- `walletStore.ts` - Manages wallet state and operations
- `transactionStore.ts` - Manages transaction state and operations
- `summaryStore.ts` - Manages summary data state

## API Routes

All database operations go through Next.js API routes:
- `/api/wallets` - CRUD operations for wallets
- `/api/transactions` - CRUD operations for transactions
- `/api/summary` - Fetch summary data
- `/api/seed` - Seed the database with initial data

## Usage

Once the database is seeded, the application will automatically:
1. Fetch data from the database when components mount
2. Update the Zustand stores with the fetched data
3. Persist changes back to the database through API calls

## Development

When developing, you can:
- View the database file directly using SQLite tools
- Reset the database by deleting `/data/business-dashboard.db` and re-seeding
- Add new data through the UI (wallets, transactions, etc.)

## Notes

- The database uses foreign key constraints
- All timestamps are stored as ISO strings
- The database is automatically initialized when the server starts
- Better-sqlite3 is configured to work with Next.js webpack bundling

