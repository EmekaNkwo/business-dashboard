'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { text, cn } from '@/lib/theme';

export default function SharePage() {
  const router = useRouter();
  const [sharedData, setSharedData] = useState<{ title?: string; text?: string; url?: string } | null>(null);

  useEffect(() => {
    // Handle shared data from Web Share Target API
    if (typeof window !== 'undefined' && window.location.search) {
      const params = new URLSearchParams(window.location.search);
      const title = params.get('title');
      const text = params.get('text');
      const url = params.get('url');

      if (title || text || url) {
        setSharedData({ title: title || undefined, text: text || undefined, url: url || undefined });
      }
    }
  }, []);

  const handleProcess = () => {
    // Process the shared data (e.g., create a transaction, note, etc.)
    console.log('Processing shared data:', sharedData);
    router.push('/');
  };

  if (!sharedData) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="p-6 max-w-md w-full">
          <h1 className={cn('text-2xl font-bold mb-4', text.primary)}>Share to InvestIQ</h1>
          <p className={cn('text-sm', text.secondary)}>
            No shared content found. Please share content from another app.
          </p>
          <Button variant="primary" onClick={() => router.push('/')} className="mt-4 w-full">
            Go to Dashboard
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="p-6 max-w-md w-full">
        <h1 className={cn('text-2xl font-bold mb-4', text.primary)}>Shared Content</h1>
        
        {sharedData.title && (
          <div className="mb-4">
            <label className={cn('text-sm font-medium', text.secondary)}>Title</label>
            <p className={cn('mt-1', text.primary)}>{sharedData.title}</p>
          </div>
        )}

        {sharedData.text && (
          <div className="mb-4">
            <label className={cn('text-sm font-medium', text.secondary)}>Text</label>
            <p className={cn('mt-1', text.secondary)}>{sharedData.text}</p>
          </div>
        )}

        {sharedData.url && (
          <div className="mb-4">
            <label className={cn('text-sm font-medium', text.secondary)}>URL</label>
            <a
              href={sharedData.url}
              target="_blank"
              rel="noopener noreferrer"
              className={cn('mt-1 text-blue-600 dark:text-blue-400 hover:underline', 'block truncate')}
            >
              {sharedData.url}
            </a>
          </div>
        )}

        <div className="flex gap-2 mt-6">
          <Button variant="primary" onClick={handleProcess} className="flex-1">
            Process
          </Button>
          <Button variant="outline" onClick={() => router.push('/')} className="flex-1">
            Cancel
          </Button>
        </div>
      </Card>
    </div>
  );
}


