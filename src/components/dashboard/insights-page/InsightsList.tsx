'use client';

import { FinancialInsight } from '@/lib/insights-service';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Check, Trash2, ExternalLink, AlertCircle, Info, AlertTriangle } from 'lucide-react';
import { text, cn, bg } from '@/lib/theme';
import { currencyService } from '@/lib/currency-service';
import Link from 'next/link';

interface InsightsListProps {
  insights: FinancialInsight[];
  onMarkAsRead?: (id: string) => void;
  onDelete?: (id: string) => void;
}

const getSeverityIcon = (severity: FinancialInsight['severity']) => {
  switch (severity) {
    case 'critical':
      return <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400" />;
    case 'warning':
      return <AlertTriangle className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />;
    default:
      return <Info className="w-5 h-5 text-blue-600 dark:text-blue-400" />;
  }
};

const getSeverityColor = (severity: FinancialInsight['severity']) => {
  switch (severity) {
    case 'critical':
      return 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 border-red-200 dark:border-red-800';
    case 'warning':
      return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800';
    default:
      return 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800';
  }
};

const getTypeLabel = (type: FinancialInsight['type']) => {
  const labels: Record<FinancialInsight['type'], string> = {
    spending_pattern: 'Spending Pattern',
    income_trend: 'Income Trend',
    budget_alert: 'Budget Alert',
    savings_opportunity: 'Savings Opportunity',
    investment_recommendation: 'Investment',
    cash_flow_warning: 'Cash Flow',
    category_analysis: 'Category Analysis',
    anomaly_detection: 'Anomaly',
  };
  return labels[type] || type;
};

export const InsightsList: React.FC<InsightsListProps> = ({
  insights,
  onMarkAsRead,
  onDelete,
}) => {
  if (insights.length === 0) {
    return (
      <div className="text-center py-12">
        <p className={cn('text-sm', text.secondary)}>No insights available</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {insights.map((insight) => (
        <Card
          key={insight.id}
          className={cn(
            'p-5 border-l-4',
            !insight.read && 'bg-blue-50/50 dark:bg-blue-900/20',
            getSeverityColor(insight.severity)
          )}
        >
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 mt-0.5">
              {getSeverityIcon(insight.severity)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className={cn('text-lg font-semibold', text.primary)}>
                      {insight.title}
                    </h3>
                    {!insight.read && (
                      <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={cn('text-xs px-2 py-0.5 rounded', 'bg-gray-200 dark:bg-gray-700', text.tertiary)}>
                      {getTypeLabel(insight.type)}
                    </span>
                    {insight.category && (
                      <span className={cn('text-xs px-2 py-0.5 rounded', 'bg-gray-200 dark:bg-gray-700', text.tertiary)}>
                        {insight.category}
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {!insight.read && onMarkAsRead && (
                    <button
                      onClick={() => onMarkAsRead(insight.id)}
                      className={cn('p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700', text.secondary)}
                      title="Mark as read"
                    >
                      <Check className="w-4 h-4" />
                    </button>
                  )}
                  {onDelete && (
                    <button
                      onClick={() => onDelete(insight.id)}
                      className="p-1 rounded hover:bg-red-100 dark:hover:bg-red-900/20 text-red-600 dark:text-red-400"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
              <p className={cn('text-sm mb-3', text.secondary)}>{insight.description}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  {insight.amount !== undefined && (
                    <div>
                      <p className={cn('text-xs', text.tertiary)}>Amount</p>
                      <p className={cn('text-sm font-semibold', text.primary)}>
                        {currencyService.formatCurrency(insight.amount)}
                      </p>
                    </div>
                  )}
                  {insight.percentage !== undefined && (
                    <div>
                      <p className={cn('text-xs', text.tertiary)}>Change</p>
                      <p className={cn('text-sm font-semibold', text.primary)}>
                        {insight.percentage.toFixed(1)}%
                      </p>
                    </div>
                  )}
                </div>
                {insight.actionable && insight.actionUrl && (
                  <Link
                    href={insight.actionUrl}
                    className={cn('text-sm font-medium flex items-center gap-1', text.primary + ' hover:underline')}
                  >
                    {insight.actionLabel || 'View Details'}
                    <ExternalLink className="w-4 h-4" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
};


