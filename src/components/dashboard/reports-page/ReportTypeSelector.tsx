'use client';

import { Card } from '@/components/ui/Card';
import { TrendingUp, PieChart, ArrowLeftRight, DollarSign } from 'lucide-react';
import { text, cn } from '@/lib/theme';

interface ReportType {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
}

const reportTypes: ReportType[] = [
  {
    id: 'income_expense',
    name: 'Income vs Expenses',
    description: 'Compare your income and expenses over time',
    icon: <TrendingUp className="w-6 h-6" />,
  },
  {
    id: 'category_breakdown',
    name: 'Category Breakdown',
    description: 'See spending by category',
    icon: <PieChart className="w-6 h-6" />,
  },
  {
    id: 'cash_flow',
    name: 'Cash Flow',
    description: 'Track money in and out',
    icon: <ArrowLeftRight className="w-6 h-6" />,
  },
  {
    id: 'profit_loss',
    name: 'Profit & Loss',
    description: 'View your profit and loss statement',
    icon: <DollarSign className="w-6 h-6" />,
  },
];

interface ReportTypeSelectorProps {
  selectedType: string | null;
  onSelect: (type: string) => void;
}

export const ReportTypeSelector: React.FC<ReportTypeSelectorProps> = ({
  selectedType,
  onSelect,
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {reportTypes.map((type) => (
        <Card
          key={type.id}
          className={cn(
            'p-6 cursor-pointer transition-all hover:shadow-md',
            selectedType === type.id
              ? 'ring-2 ring-orange-500 bg-orange-50 dark:bg-orange-900/20'
              : ''
          )}
          onClick={() => onSelect(type.id)}
        >
          <div className="flex items-start gap-4">
            <div
              className={cn(
                'p-3 rounded-lg',
                selectedType === type.id
                  ? 'bg-orange-500 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
              )}
            >
              {type.icon}
            </div>
            <div className="flex-1">
              <h3 className={cn('font-semibold mb-1', text.primary)}>{type.name}</h3>
              <p className={cn('text-xs', text.secondary)}>{type.description}</p>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
};


