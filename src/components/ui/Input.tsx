import React from 'react';
import { LucideIcon } from 'lucide-react';
import { components, text, cn } from '@/lib/theme';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: React.ReactNode;
  icon?: LucideIcon;
  error?: string;
  helperText?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(({
  label,
  icon: Icon,
  error,
  helperText,
  className = '',
  ...props
}, ref) => {
  const errorStyles = error ? 'border-red-300 dark:border-red-700 focus:ring-red-500' : '';

  return (
    <div className="w-full">
      {label && (
        <label className={cn('block text-sm font-medium mb-2', text.label)}>
          {typeof label === 'string' ? label : label}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
            <Icon className={cn('w-5 h-5', text.muted)} />
          </div>
        )}
        <input
          ref={ref}
          className={cn(
            components.input,
            Icon && 'pl-10',
            errorStyles,
            className
          )}
          {...props}
        />
      </div>
      {error && (
        <p className={cn('mt-1 text-sm', text.error)}>{error}</p>
      )}
      {helperText && !error && (
        <p className={cn('mt-1 text-sm', text.tertiary)}>{helperText}</p>
      )}
    </div>
  );
});

