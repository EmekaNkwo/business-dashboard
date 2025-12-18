export interface SummaryDataPoint {
  name: string;
  income: number;
  paid: number;
  expenses?: number;
  savings?: number;
}

export interface SummaryMetric {
  label: string;
  value: string;
  trend: number;
  trendPositive: boolean;
  icon?: string;
}

export interface AverageCard {
  label: string;
  value: string;
  trend: number;
  trendPositive: boolean;
  period: string;
}

// Weekly chart data
export const weeklySummaryData: SummaryDataPoint[] = [
  { name: 'Mon', income: 4000, paid: 2400, expenses: 1800, savings: 1600 },
  { name: 'Tue', income: 3000, paid: 1398, expenses: 1200, savings: 1602 },
  { name: 'Wed', income: 5000, paid: 3000, expenses: 2200, savings: 2000 },
  { name: 'Thu', income: 4500, paid: 2780, expenses: 2000, savings: 1720 },
  { name: 'Fri', income: 6000, paid: 3500, expenses: 2800, savings: 2500 },
  { name: 'Sat', income: 3500, paid: 2000, expenses: 1500, savings: 1500 },
  { name: 'Sun', income: 4800, paid: 2800, expenses: 2100, savings: 1900 },
];

// Monthly chart data
export const monthlySummaryData: SummaryDataPoint[] = [
  { name: 'Week 1', income: 28000, paid: 16800, expenses: 12000, savings: 11200 },
  { name: 'Week 2', income: 32000, paid: 19200, expenses: 14000, savings: 12800 },
  { name: 'Week 3', income: 35000, paid: 21000, expenses: 15000, savings: 14000 },
  { name: 'Week 4', income: 38000, paid: 22800, expenses: 16000, savings: 15200 },
];

// Summary metrics
export const summaryMetrics: SummaryMetric[] = [
  {
    label: 'Total Income',
    value: '12.135,00',
    trend: 12.5,
    trendPositive: true,
  },
  {
    label: 'Total paid',
    value: '8.873,00',
    trend: 8.3,
    trendPositive: true,
  },
  {
    label: 'Total Expenses',
    value: '6.450,00',
    trend: -5.2,
    trendPositive: false,
  },
  {
    label: 'Net Savings',
    value: '5.685,00',
    trend: 15.8,
    trendPositive: true,
  },
];

// Average cards data
export const averageCards: AverageCard[] = [
  {
    label: 'Weekly average',
    value: '25.460,00',
    trend: -11.5,
    trendPositive: false,
    period: 'vs last week',
  },
  {
    label: 'Annual average',
    value: '25.460,00',
    trend: 11.5,
    trendPositive: true,
    period: 'vs last year',
  },
  {
    label: 'Monthly average',
    value: '133.000,00',
    trend: 8.2,
    trendPositive: true,
    period: 'vs last month',
  },
  {
    label: 'Quarterly average',
    value: '399.000,00',
    trend: 12.4,
    trendPositive: true,
    period: 'vs last quarter',
  },
];

