'use client';

import { useState, useEffect } from 'react';
import { Header } from '../Header';
import { InsightsList } from './InsightsList';
import { useInsightsStore } from '@/store/insightsStore';
import { Button } from '@/components/ui/Button';
import { RefreshCw, Check, Sparkles } from 'lucide-react';
import { bg, text, cn } from '@/lib/theme';

export const InsightsPage = () => {
  const {
    insights,
    unreadCount,
    loading,
    fetchInsights,
    generateInsights,
    markAllAsRead,
    deleteInsight,
    getUnreadCount,
  } = useInsightsStore();

  const [showUnreadOnly, setShowUnreadOnly] = useState(false);
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    fetchInsights(undefined, showUnreadOnly);
    getUnreadCount();
  }, [fetchInsights, getUnreadCount, showUnreadOnly]);

  const handleGenerate = async () => {
    setGenerating(true);
    await generateInsights();
    setGenerating(false);
    await fetchInsights(undefined, showUnreadOnly);
    await getUnreadCount();
  };

  const unreadInsights = insights.filter((i) => !i.read);

  return (
    <div className={bg.page}>
      <Header
        title="Financial Insights"
        subtitle="AI-powered insights and recommendations for your finances"
        showActionButtons={false}
      />

      <main className="mx-14 px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className={cn('text-3xl font-bold', text.primary)}>Insights</h1>
            <p className={cn('text-sm mt-1', text.secondary)}>
              {unreadCount > 0 ? `${unreadCount} new insight${unreadCount !== 1 ? 's' : ''}` : 'All insights reviewed'}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              icon={<RefreshCw className={cn('w-4 h-4', generating && 'animate-spin')} />}
              onClick={handleGenerate}
              disabled={generating || loading}
            >
              {generating ? 'Generating...' : 'Generate Insights'}
            </Button>
            <Button
              variant="outline"
              onClick={() => setShowUnreadOnly(!showUnreadOnly)}
            >
              {showUnreadOnly ? 'Show All' : 'Unread Only'}
            </Button>
            {unreadCount > 0 && (
              <Button
                variant="outline"
                icon={<Check className="w-4 h-4" />}
                onClick={markAllAsRead}
              >
                Mark All Read
              </Button>
            )}
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <p className={cn('text-gray-500 dark:text-gray-400')}>Loading insights...</p>
          </div>
        ) : (
          <InsightsList
            insights={showUnreadOnly ? unreadInsights : insights}
            onMarkAsRead={(id) => {
              useInsightsStore.getState().markAsRead(id);
            }}
            onDelete={(id) => {
              if (confirm('Are you sure you want to delete this insight?')) {
                deleteInsight(id);
              }
            }}
          />
        )}
      </main>
    </div>
  );
};


