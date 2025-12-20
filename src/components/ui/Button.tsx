import React from 'react';
import { components, cn } from '@/lib/theme';

interface ButtonProps {
  children?: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  className?: string;
  onClick?: () => void;
  icon?: React.ReactNode;
  type?: 'button' | 'submit' | 'reset';
  form?: string;
  disabled?: boolean;
  'aria-label'?: string;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  className = '',
  onClick,
  icon,
  type = 'button',
  form,
  disabled = false,
  'aria-label': ariaLabel,
}) => {
  const baseStyles = variant === 'ghost' 
    ? 'rounded-lg font-medium transition-colors flex items-center gap-2'
    : 'px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2';

  return (
    <button
      type={type}
      form={form}
      disabled={disabled}
      className={cn(
        baseStyles,
        components.button[variant],
        disabled && 'opacity-50 cursor-not-allowed',
        className
      )}
      onClick={onClick}
      aria-label={ariaLabel}
    >
      {icon && <span>{icon}</span>}
      {children}
    </button>
  );
};

