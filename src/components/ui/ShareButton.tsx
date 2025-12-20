'use client';

import { Share2 } from 'lucide-react';
import { Button } from './Button';
import { text, cn } from '@/lib/theme';

interface ShareButtonProps {
  title?: string;
  text?: string;
  url?: string;
  className?: string;
}

export const ShareButton: React.FC<ShareButtonProps> = ({
  title = 'InvestIQ Dashboard',
  text: shareText,
  url,
  className,
}) => {
  const handleShare = async () => {
    const shareData = {
      title,
      text: shareText || 'Check out my InvestIQ dashboard',
      url: url || window.location.href,
    };

    if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
      try {
        await navigator.share(shareData);
      } catch (error) {
        // User cancelled or error occurred
        console.log('Share cancelled or failed:', error);
      }
    } else {
      // Fallback: copy to clipboard
      if (url) {
        await navigator.clipboard.writeText(url);
        alert('Link copied to clipboard!');
      }
    }
  };

  return (
    <Button
      variant="outline"
      icon={<Share2 className="w-4 h-4" />}
      onClick={handleShare}
      className={className}
      aria-label="Share"
    >
      Share
    </Button>
  );
};


