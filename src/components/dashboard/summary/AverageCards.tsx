'use client';

import { Card } from '../../ui/Card';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { AverageCard } from './summaryData';
import { text, cn } from '@/lib/theme';

interface AverageCardsProps {
  cards: AverageCard[];
  columns?: 2 | 3 | 4;
}

export const AverageCards: React.FC<AverageCardsProps> = ({
  cards,
  columns = 2,
}) => {
  const gridCols = {
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
  };

  return (
    <div className={`grid ${gridCols[columns]} gap-4`}>
      {cards.map((card, index) => (
        <Card
          key={index}
          className="p-5 hover:shadow-md transition-shadow duration-200"
        >
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className={cn('text-sm mb-2', text.secondary)}>{card.label}</p>
              <p className={cn('text-2xl font-bold', text.primary)}>{card.value}</p>
            </div>
            <div className="text-right ml-4">
              <div className="flex items-center gap-1 justify-end mb-1">
                {card.trendPositive ? (
                  <TrendingUp className="w-4 h-4 text-green-500" />
                ) : (
                  <TrendingDown className="w-4 h-4 text-red-500" />
                )}
                <span
                  className={cn('text-sm font-semibold', card.trendPositive ? text.success : text.error)}
                >
                  {card.trendPositive ? '+' : ''}
                  {card.trend}%
                </span>
              </div>
              <p className={cn('text-xs', text.tertiary)}>{card.period}</p>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
};

