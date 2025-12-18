# InvestIQ - Business Dashboard

A modern, full-featured business dashboard application for managing investments, income, expenses, and financial activities. Built with Next.js, React, and SQLite for a seamless financial management experience.

## 🚀 Features

### 📊 Dashboard Overview

- **Financial Summary**: View your income, expenses, savings, and paid amounts with interactive charts
- **Activity Tracking**: Monitor receipts, contributions, investments, savings, and expenses with trend indicators
- **Transaction History**: Complete transaction log with filtering and search capabilities
- **Business Insights**: Get personalized business prompts, tips, and reminders

### 💼 Wallet Management

- **Multiple Wallet Types**: Support for checking, savings, investment, credit, crypto, and business accounts
- **Wallet Overview**: View total balance, active wallets count, and detailed wallet information
- **Transaction Tracking**: Link transactions to specific wallets for better organization
- **Wallet Status**: Track wallet status (active, inactive, frozen, closed)

### 📈 Activity Monitoring

- **Comprehensive Activity View**: Dedicated page to view all financial activities
- **Advanced Filtering**: Filter activities by type (transaction, payment, investment, etc.) and status
- **Search Functionality**: Quickly find specific activities
- **Activity Details**: View detailed information about each activity including amount, date, category, and status

### ⚙️ Settings & Preferences

- **Account Settings**: Manage your profile and account preferences
- **Application Settings**: Customize notification, security, and display preferences
- **Theme Customization**: Switch between light and dark modes

### 🎨 User Experience

- **Dark/Light Mode**: Full theme support with centralized theme system
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Interactive Charts**: Beautiful data visualizations using Recharts
- **Real-time Updates**: Instant updates when data changes

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **UI Library**: React 19
- **State Management**: Zustand
- **Database**: SQLite (better-sqlite3)
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Icons**: Lucide React
- **Type Safety**: TypeScript

## 📦 Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd business-dashboard
   ```

2. **Install dependencies**

   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Run the development server**

   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🗄️ Database Setup

The application uses SQLite for data persistence. The database is automatically created on first run and stored in the `data/` directory.

### Seed Initial Data

To populate the database with sample data:

```bash
# Start the development server first
npm run dev

# In another terminal, seed the database
curl -X POST http://localhost:3000/api/seed
```

The database will be automatically seeded on first run if it's empty.

## 📁 Project Structure

```
src/
├── app/                    # Next.js app router pages
├── components/             # React components
│   ├── dashboard/          # Dashboard-specific components
│   │   ├── activity/       # Activity section components
│   │   ├── summary/       # Summary section components
│   │   ├── transactions/  # Transaction components
│   │   ├── wallets-page/  # Wallet management components
│   │   └── settings-page/ # Settings components
│   └── ui/                # Reusable UI components
├── lib/                   # Utility libraries
│   ├── db.ts             # Database configuration
│   ├── db-service.ts     # Database service functions
│   ├── db-seed.ts        # Database seeding functions
│   └── theme.ts          # Centralized theme system
└── store/                # Zustand state stores
    ├── walletStore.ts
    ├── transactionStore.ts
    ├── summaryStore.ts
    └── themeStore.ts
```

## 🎨 Theme System

The application features a centralized theme system for easy dark/light mode implementation. See `THEME_GUIDE.md` for detailed documentation on using the theme utilities.

## 📚 API Routes

- `/api/wallets` - Wallet CRUD operations
- `/api/transactions` - Transaction CRUD operations
- `/api/summary` - Fetch summary data
- `/api/activity` - Fetch activity data
- `/api/seed` - Seed database with initial data

## 🚀 Deployment

The easiest way to deploy this Next.js app is using [Vercel](https://vercel.com):

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/business-dashboard)

For more deployment options, see the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying).

## 📝 Learn More

- [Next.js Documentation](https://nextjs.org/docs) - Learn about Next.js features and API
- [Learn Next.js](https://nextjs.org/learn) - An interactive Next.js tutorial
- [Zustand Documentation](https://zustand-demo.pmnd.rs/) - State management library
- [Tailwind CSS Documentation](https://tailwindcss.com/docs) - Utility-first CSS framework

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

Built with ❤️ using Next.js and React
