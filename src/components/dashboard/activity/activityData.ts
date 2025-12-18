import React from 'react';

export interface ActivityData {
  id: string;
  icon: React.ReactNode;
  title: string;
  value: string;
  trend: string;
  trendPositive: boolean;
  dark?: boolean;
  chartData: Array<{ value: number }>;
}

// Generate chart data with variations
const generateChartData = (baseValue: number, variance: number = 20) => {
  return Array.from({ length: 7 }, (_, i) => ({
    value: baseValue + Math.sin(i) * variance + Math.random() * 10,
  }));
};

// Receipts chart - upward trend
export const receiptsChartData = [
  { value: 100 },
  { value: 115 },
  { value: 125 },
  { value: 140 },
  { value: 135 },
  { value: 150 },
  { value: 165 },
];

// Contributions chart - steady upward
export const contributionsChartData = [
  { value: 80 },
  { value: 90 },
  { value: 95 },
  { value: 100 },
  { value: 105 },
  { value: 110 },
  { value: 115 },
];

// Ours chart - downward trend
export const oursChartData = [
  { value: 150 },
  { value: 140 },
  { value: 130 },
  { value: 120 },
  { value: 110 },
  { value: 100 },
  { value: 95 },
];

// Investments chart - volatile upward
export const investmentsChartData = [
  { value: 90 },
  { value: 110 },
  { value: 95 },
  { value: 120 },
  { value: 115 },
  { value: 130 },
  { value: 140 },
];

// Savings chart - steady growth
export const savingsChartData = [
  { value: 70 },
  { value: 75 },
  { value: 80 },
  { value: 85 },
  { value: 90 },
  { value: 95 },
  { value: 100 },
];

// Expenses chart - controlled downward
export const expensesChartData = [
  { value: 120 },
  { value: 115 },
  { value: 110 },
  { value: 105 },
  { value: 100 },
  { value: 95 },
  { value: 90 },
];

