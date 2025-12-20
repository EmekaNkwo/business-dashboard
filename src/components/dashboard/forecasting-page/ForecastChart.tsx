'use client';

import { Forecast, Projection } from '@/lib/forecasting-service';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { text, cn } from '@/lib/theme';
import { currencyService } from '@/lib/currency-service';

interface ForecastChartProps {
  forecast: Forecast;
  showCumulative?: boolean;
}

export const ForecastChart: React.FC<ForecastChartProps> = ({
  forecast,
  showCumulative = false,
}) => {
  const chartData = forecast.projections.map((p) => ({
    date: new Date(p.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    amount: p.amount,
    cumulative: p.cumulative || 0,
  }));

  return (
    <div className="w-full h-80">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
          <XAxis
            dataKey="date"
            stroke="var(--text-secondary)"
            style={{ fontSize: '12px' }}
          />
          <YAxis
            stroke="var(--text-secondary)"
            style={{ fontSize: '12px' }}
            tickFormatter={(value) => currencyService.formatCurrency(value)}
          />
          <Tooltip
            formatter={(value: number | undefined) => currencyService.formatCurrency(value ?? 0)}
            contentStyle={{
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: '8px',
            }}
          />
          <Legend />
          <Line
            type="monotone"
            dataKey="amount"
            stroke="#f97316"
            strokeWidth={2}
            name="Projected Amount"
          />
          {showCumulative && (
            <Line
              type="monotone"
              dataKey="cumulative"
              stroke="#3b82f6"
              strokeWidth={2}
              name="Cumulative"
            />
          )}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

