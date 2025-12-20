# InvestIQ - Business Dashboard

A modern business dashboard for managing investments, income, expenses, and financial activities. Built with Next.js, React, and SQLite.

## 📸 Preview

![Dashboard Preview](./public/images/dashboard.png)

## 🚀 Features

- **Dashboard**: Financial summary with interactive charts, activity tracking, and customizable widgets
- **Wallet Management**: Multiple wallet types (checking, savings, investment, credit, crypto, business) with multi-currency support
- **Reports & Analytics**: Income/expense reports, category breakdowns, cash flow, and profit/loss with advanced filtering
- **Receipt Management**: Upload, store, and organize receipts with image support and transaction linking
- **Investment Portfolio**: Track investments, portfolio performance, asset allocation, and snapshots
- **Advanced Search**: Full-text search across all entities with smart suggestions and filters
- **Tags & Labels**: Create custom tags to organize transactions, receipts, and investments
- **Multi-currency Support**: Support for multiple currencies with automatic conversion and exchange rates
- **Financial Forecasting**: Cash flow projections, scenario planning, and what-if analysis
- **Data Export/Import**: Export and import data in JSON/CSV formats for backup and migration
- **Notifications**: System notifications with customizable preferences and actionable alerts
- **Mobile PWA**: Progressive Web App with offline support and responsive design
- **Dashboard Customization**: Customize widgets, layouts, and visibility to match your workflow
- **Financial Insights**: AI-powered insights including spending patterns, budget alerts, and savings opportunities
- **Integrations**: Connect with banking (Plaid), accounting (QuickBooks, Xero), payment processors (Stripe, PayPal), and cloud storage

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router) | React 19 | TypeScript
- **State Management**: Zustand
- **Database**: SQLite (better-sqlite3)
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Icons**: Lucide React

## 📦 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000
```

The database is automatically created and seeded on first run.

## 📁 Project Structure

```
src/
├── app/              # Next.js pages and API routes
├── components/       # React components
│   ├── dashboard/     # Feature-specific components
│   └── ui/          # Reusable UI components
├── lib/             # Services and utilities
└── store/           # Zustand stores
```

## 🚀 Deployment

Deploy easily with [Vercel](https://vercel.com) or any Next.js-compatible platform.

### ⚠️ Important: Database on Vercel

SQLite doesn't work well on Vercel's serverless functions. The app will use `/tmp` directory (data won't persist). For production, use:

- **Vercel Postgres** (recommended) - See `VERCEL_DEPLOYMENT.md`
- **Turso** (SQLite-compatible cloud database) - See `VERCEL_DEPLOYMENT.md`

See `VERCEL_DEPLOYMENT.md` for detailed migration instructions.

---

Built with ❤️ using Next.js and React
