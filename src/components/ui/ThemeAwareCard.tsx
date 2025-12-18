/**
 * Example: Theme-aware Card component using centralized theme utilities
 * 
 * This demonstrates how to use the centralized theme system
 */
import React from 'react';
import { components, cn } from '@/lib/theme';

interface ThemeAwareCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export const ThemeAwareCard: React.FC<ThemeAwareCardProps> = ({
  children,
  className = '',
  hover = false,
}) => {
  return (
    <div
      className={cn(
        hover ? components.cardHover : components.card,
        className
      )}
    >
      {children}
    </div>
  );
};

