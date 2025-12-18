/**
 * Example: Theme-aware Button component using centralized theme utilities
 */
import React from 'react';
import { components, cn } from '@/lib/theme';

interface ThemeAwareButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  children: React.ReactNode;
}

export const ThemeAwareButton: React.FC<ThemeAwareButtonProps> = ({
  variant = 'primary',
  children,
  className = '',
  ...props
}) => {
  return (
    <button
      className={cn(components.button[variant], className)}
      {...props}
    >
      {children}
    </button>
  );
};

