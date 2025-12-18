'use client';

import { text, cn } from '@/lib/theme';

interface BusinessPromptHeaderProps {
  title?: string;
  description?: string;
}

export const BusinessPromptHeader: React.FC<BusinessPromptHeaderProps> = ({
  title = 'Business Insights',
  description = 'Stay updated with important updates and tips',
}) => {
  return (
    <div className="mb-4">
      <h3 className={cn('text-lg font-semibold mb-1', text.primary)}>{title}</h3>
      <p className={cn('text-sm', text.secondary)}>{description}</p>
    </div>
  );
};

