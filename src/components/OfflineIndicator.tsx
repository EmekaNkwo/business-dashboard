'use client';

import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '@/hooks/useOnlineStatus';
import { text, cn, bg, border } from '@/lib/theme';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) {
    return null;
  }

  return (
    <div
      className={cn(
        'fixed top-0 left-0 right-0 z-50',
        'bg-yellow-500 dark:bg-yellow-600',
        'text-white',
        'px-4 py-2',
        'flex items-center justify-center gap-2',
        'shadow-md'
      )}
    >
      <WifiOff className="w-4 h-4" />
      <span className="text-sm font-medium">You're offline. Some features may be limited.</span>
    </div>
  );
};


