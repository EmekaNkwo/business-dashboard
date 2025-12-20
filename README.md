# InvestIQ - Business Dashboard

A modern business dashboard for managing investments, income, expenses, and financial activities. Built with Next.js, React, and SQLite.

## 📸 Preview

![Dashboard Preview](./public/images/dashboard.png)

## 🚀 Features

- **Dashboard**: Financial summary, activity tracking, transaction history, and business insights
- **Wallet Management**: Multiple wallet types (checking, savings, investment, credit, crypto, business)
- **Reports & Analytics**: Income/expense reports, category breakdowns, cash flow, and profit/loss
- **Receipt Management**: Upload, store, and organize receipts with image support
- **Investment Portfolio**: Track investments, portfolio performance, and asset allocation
- **Advanced Search**: Full-text search across transactions, receipts, and investments
- **Tags & Labels**: Organize transactions and receipts with custom tags
- **Multi-currency Support**: Support for multiple currencies with exchange rates
- **Financial Forecasting**: Cash flow projections and scenario planning
- **Data Export/Import**: Export and import data in JSON/CSV formats
- **Notifications**: System notifications and preferences
- **Mobile PWA**: Progressive Web App with offline support
- **Dashboard Customization**: Customize widgets and layout
- **Financial Insights**: AI-powered insights and recommendations
- **Integrations**: Connect with banking, accounting, payment, and storage services

## 🛠️ Tech Stack

- Next.js 16 (App Router) | React 19 | TypeScript
- Zustand (State Management) | SQLite (Database)
- Tailwind CSS | Recharts | Lucide Icons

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
│   ├── dashboard/    # Feature-specific components
│   └── ui/          # Reusable UI components
├── lib/             # Services and utilities
└── store/           # Zustand stores
```

## 🚀 Deployment

Deploy easily with [Vercel](https://vercel.com) or any Next.js-compatible platform.

---

Built with ❤️ using Next.js and React
