import db from './db';
import { wallets } from '../components/dashboard/wallets-page/walletsData';
import { transactions } from '../components/dashboard/transactions/transactionsData';
import { 
  weeklySummaryData, 
  monthlySummaryData, 
  summaryMetrics, 
  averageCards 
} from '../components/dashboard/summary/summaryData';
import { 
  receiptsChartData,
  contributionsChartData,
  oursChartData,
  investmentsChartData,
  savingsChartData,
  expensesChartData
} from '../components/dashboard/activity/activityData';
import { businessPrompts } from '../components/dashboard/business-prompt/promptsData';
import { activityItems } from '../components/dashboard/activity-page/activityPageData';
import { settingsSections } from '../components/dashboard/settings-page/settingsData';
import { seedNotifications } from './notifications-seed';
import { seedDashboardCustomization } from './dashboard-customization-seed';

// Seed wallets
export function seedWallets() {
  const stmt = db.prepare(`
    INSERT OR REPLACE INTO wallets (
      id, name, type, status, balance, currency, accountNumber, bankName,
      cardNumber, expiryDate, holderName, icon, color, transactions, lastTransaction
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const insertMany = db.transaction((wallets) => {
    for (const wallet of wallets) {
      stmt.run(
        wallet.id,
        wallet.name,
        wallet.type,
        wallet.status,
        wallet.balance,
        wallet.currency,
        wallet.accountNumber || null,
        wallet.bankName || null,
        wallet.cardNumber || null,
        wallet.expiryDate || null,
        wallet.holderName || null,
        wallet.icon || null,
        wallet.color || null,
        wallet.transactions || 0,
        wallet.lastTransaction || null
      );
    }
  });

  insertMany(wallets);
  console.log(`Seeded ${wallets.length} wallets`);
}

// Seed transactions
export function seedTransactions() {
  const stmt = db.prepare(`
    INSERT OR REPLACE INTO transactions (
      id, walletId, name, status, date, amount, type, category
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const insertMany = db.transaction((transactions) => {
    for (const transaction of transactions) {
      // Randomly assign transactions to wallets
      const walletIds = wallets.map(w => w.id);
      const randomWalletId = walletIds[Math.floor(Math.random() * walletIds.length)];
      
      stmt.run(
        transaction.id,
        randomWalletId,
        transaction.name,
        transaction.status,
        transaction.date,
        transaction.amount,
        transaction.type || null,
        transaction.category || null
      );
    }
  });

  insertMany(transactions);
  console.log(`Seeded ${transactions.length} transactions`);
}

// Seed summary data
export function seedSummaryData() {
  const stmt = db.prepare(`
    INSERT OR REPLACE INTO summary_data (
      id, period, name, income, paid, expenses, savings
    ) VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  const insertMany = db.transaction((data, period) => {
    for (const item of data) {
      stmt.run(
        `${period}-${item.name}`,
        period,
        item.name,
        item.income,
        item.paid,
        item.expenses || null,
        item.savings || null
      );
    }
  });

  insertMany(weeklySummaryData, 'weekly');
  insertMany(monthlySummaryData, 'monthly');
  console.log('Seeded summary data');
}

// Seed summary metrics
export function seedSummaryMetrics() {
  const stmt = db.prepare(`
    INSERT OR REPLACE INTO summary_metrics (
      id, label, value, trend, trendPositive
    ) VALUES (?, ?, ?, ?, ?)
  `);

  const insertMany = db.transaction((metrics) => {
    for (const metric of metrics) {
      stmt.run(
        metric.label.toLowerCase().replace(/\s+/g, '-'),
        metric.label,
        metric.value,
        metric.trend,
        metric.trendPositive ? 1 : 0
      );
    }
  });

  insertMany(summaryMetrics);
  console.log(`Seeded ${summaryMetrics.length} summary metrics`);
}

// Seed average cards
export function seedAverageCards() {
  const stmt = db.prepare(`
    INSERT OR REPLACE INTO average_cards (
      id, label, value, trend, trendPositive, period
    ) VALUES (?, ?, ?, ?, ?, ?)
  `);

  const insertMany = db.transaction((cards) => {
    for (const card of cards) {
      stmt.run(
        card.label.toLowerCase().replace(/\s+/g, '-'),
        card.label,
        card.value,
        card.trend,
        card.trendPositive ? 1 : 0,
        card.period
      );
    }
  });

  insertMany(averageCards);
  console.log(`Seeded ${averageCards.length} average cards`);
}

// Seed activity data
export function seedActivityData() {
  const stmt = db.prepare(`
    INSERT OR REPLACE INTO activity_data (
      id, title, value, trend, trendPositive, chartData
    ) VALUES (?, ?, ?, ?, ?, ?)
  `);

  const activityDataItems = [
    {
      id: 'receipts',
      title: 'Receipts',
      value: '120.560,00',
      trend: '+11.5%',
      trendPositive: true,
      chartData: JSON.stringify(receiptsChartData),
    },
    {
      id: 'contributions',
      title: 'Contributions',
      value: '37.272,00',
      trend: '+4.5%',
      trendPositive: true,
      chartData: JSON.stringify(contributionsChartData),
    },
    {
      id: 'ours',
      title: 'Ours',
      value: '9.239,00',
      trend: '-20.0%',
      trendPositive: false,
      chartData: JSON.stringify(oursChartData),
    },
    {
      id: 'investments',
      title: 'Investments',
      value: '245.890,00',
      trend: '+18.2%',
      trendPositive: true,
      chartData: JSON.stringify(investmentsChartData),
    },
    {
      id: 'savings',
      title: 'Savings',
      value: '156.340,00',
      trend: '+8.7%',
      trendPositive: true,
      chartData: JSON.stringify(savingsChartData),
    },
    {
      id: 'expenses',
      title: 'Expenses',
      value: '89.450,00',
      trend: '-12.3%',
      trendPositive: false, // Lower expenses shown as negative trend
      chartData: JSON.stringify(expensesChartData),
    },
  ];

  const insertMany = db.transaction((items) => {
    for (const item of items) {
      stmt.run(
        item.id,
        item.title,
        item.value,
        item.trend,
        item.trendPositive ? 1 : 0,
        item.chartData
      );
    }
  });

  insertMany(activityDataItems);
  console.log(`Seeded ${activityDataItems.length} activity data items`);
}

// Seed business prompts
export function seedBusinessPrompts() {
  const stmt = db.prepare(`
    INSERT OR REPLACE INTO business_prompts (
      id, title, description, icon, type, actionLabel, priority
    ) VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  const insertMany = db.transaction((prompts) => {
    for (const prompt of prompts) {
      stmt.run(
        prompt.id,
        prompt.title,
        prompt.description || null,
        prompt.icon || null,
        prompt.type,
        prompt.actionLabel || null,
        prompt.priority || null
      );
    }
  });

  insertMany(businessPrompts);
  console.log(`Seeded ${businessPrompts.length} business prompts`);
}

// Seed activity items
export function seedActivityItems() {
  const stmt = db.prepare(`
    INSERT OR REPLACE INTO activity_items (
      id, title, description, type, status, amount, date, time, category, icon
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const insertMany = db.transaction((items) => {
    for (const item of items) {
      stmt.run(
        item.id,
        item.title,
        item.description,
        item.type,
        item.status,
        item.amount,
        item.date,
        item.time,
        item.category || null,
        item.icon || null
      );
    }
  });

  insertMany(activityItems);
  console.log(`Seeded ${activityItems.length} activity items`);
}

// Seed settings
export function seedSettings() {
  const stmt = db.prepare(`
    INSERT OR REPLACE INTO settings (
      id, sectionId, settingId, label, description, value, type
    ) VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  const insertMany = db.transaction((sections) => {
    for (const section of sections) {
      for (const item of section.items) {
        let value: string;
        if (item.type === 'toggle') {
          value = (item.value as boolean) ? 'true' : 'false';
        } else {
          value = String(item.value || '');
        }

        const type = item.type === 'toggle' ? 'boolean' : 
                     item.type === 'select' || item.type === 'input' ? 'string' : 
                     'string';

        stmt.run(
          `${section.id}-${item.id}`,
          section.id,
          item.id,
          item.label,
          item.description || null,
          value,
          type
        );
      }
    }
  });

  insertMany(settingsSections);
  console.log(`Seeded settings from ${settingsSections.length} sections`);
}

// Seed all data
export function seedAll() {
  try {
    seedWallets();
    seedTransactions();
    seedSummaryData();
    seedSummaryMetrics();
    seedAverageCards();
    seedActivityData();
    seedBusinessPrompts();
    seedActivityItems();
    seedSettings();
    console.log('Database seeded successfully!');
  } catch (error) {
    console.error('Error seeding database:', error);
    throw error;
  }
}

