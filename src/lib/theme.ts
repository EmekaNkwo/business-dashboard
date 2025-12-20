/**
 * Centralized theme utilities for dark/light mode
 * 
 * This file provides reusable theme-aware class combinations and utilities
 * to make implementing dark mode across components easier and more consistent.
 */

import { type ClassValue } from 'clsx';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Utility function to merge class names
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Theme-aware background colors
 */
export const bg = {
  page: 'bg-gray-50 dark:bg-gray-900',
  card: 'bg-white dark:bg-gray-800',
  cardHover: 'bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700',
  input: 'bg-white dark:bg-gray-700',
  modal: 'bg-white dark:bg-gray-800',
  sidebar: 'bg-white dark:bg-gray-800',
  dropdown: 'bg-white dark:bg-gray-800',
  button: {
    primary: 'bg-orange-500 dark:bg-orange-500 hover:bg-orange-600 dark:hover:bg-orange-600',
    secondary: 'bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600',
    outline: 'bg-transparent dark:bg-transparent',
  },
} as const;

/**
 * Theme-aware text colors
 */
export const text = {
  primary: 'text-gray-900 dark:text-white',
  secondary: 'text-gray-600 dark:text-gray-400',
  tertiary: 'text-gray-500 dark:text-gray-400',
  muted: 'text-gray-400 dark:text-gray-500',
  label: 'text-gray-700 dark:text-gray-300',
  error: 'text-red-600 dark:text-red-400',
  success: 'text-green-600 dark:text-green-400',
  warning: 'text-yellow-600 dark:text-yellow-400',
  info: 'text-blue-600 dark:text-blue-400',
} as const;

/**
 * Theme-aware border colors
 */
export const border = {
  default: 'border-gray-200 dark:border-gray-700',
  light: 'border-gray-100 dark:border-gray-800',
  medium: 'border-gray-300 dark:border-gray-600',
  strong: 'border-gray-400 dark:border-gray-500',
  accent: 'border-orange-500 dark:border-orange-500',
  error: 'border-red-300 dark:border-red-700',
} as const;

/**
 * Theme-aware shadow utilities
 */
export const shadow = {
  sm: 'shadow-sm dark:shadow-sm',
  md: 'shadow-md dark:shadow-lg',
  lg: 'shadow-lg dark:shadow-xl',
  xl: 'shadow-xl dark:shadow-2xl',
} as const;

/**
 * Common component class combinations
 */
export const components = {
  // Page container
  page: cn(bg.page, 'min-h-screen'),
  
  // Card component
  card: cn(
    bg.card,
    border.default,
    'rounded-lg shadow-sm p-6'
  ),
  
  cardHover: cn(
    bg.cardHover,
    border.default,
    'rounded-lg shadow-sm p-6 transition-all duration-200 cursor-pointer'
  ),
  
  // Input field
  input: cn(
    bg.input,
    border.medium,
    text.primary,
    'w-full px-3 py-2 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-colors placeholder-gray-400 dark:placeholder-gray-500'
  ),
  
  // Button variants
  button: {
    primary: cn(
      bg.button.primary,
      'text-white font-medium rounded-lg px-4 py-2 transition-colors'
    ),
    secondary: cn(
      bg.button.secondary,
      text.label,
      'font-medium rounded-lg px-4 py-2 transition-colors'
    ),
    outline: cn(
      bg.button.outline,
      border.medium,
      text.primary,
      'font-medium rounded-lg px-4 py-2 transition-colors hover:bg-gray-50 dark:hover:bg-gray-700'
    ),
    ghost: cn(
      bg.button.outline,
      text.secondary,
      'font-medium rounded-lg px-4 py-2 transition-colors hover:bg-gray-100 dark:hover:bg-gray-700'
    ),
  },
  
  // Modal
  modal: {
    overlay: 'fixed inset-0 bg-black bg-opacity-30 dark:bg-opacity-50 flex items-center justify-center z-50 p-4',
    container: cn(
      bg.modal,
      border.default,
      shadow.lg,
      'rounded-lg w-full max-h-[90vh] overflow-y-auto'
    ),
    header: cn(
      border.default,
      'p-6 border-b flex items-center justify-between'
    ),
    body: cn(bg.modal, 'p-6'),
    footer: cn(
      bg.modal,
      border.default,
      'p-6 border-t'
    ),
  },
  
  // Dropdown
  dropdown: {
    container: cn(
      bg.dropdown,
      border.default,
      shadow.md,
      'rounded-lg p-0'
    ),
    item: cn(
      text.primary,
      'px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors'
    ),
  },
  
  // Selection button (for type/status selectors)
  selectionButton: {
    base: cn(
      'p-3 border-2 rounded-lg transition-colors',
      text.label
    ),
    selected: cn(
      'border-orange-500 dark:border-orange-500 bg-orange-50 dark:bg-orange-900/30',
      text.primary
    ),
    unselected: cn(
      'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 bg-white dark:bg-gray-700'
    ),
  },
} as const;

/**
 * Helper function to create theme-aware class strings
 * Alias for cn() with better semantic naming for theme-related usage
 * @example
 * theme('bg-white', 'dark:bg-gray-800') // Returns merged classes
 * theme(components.card, 'custom-class') // Combines with component classes
 */
export function theme(...classes: ClassValue[]): string {
  return cn(...classes);
}

// cn is already exported above

/**
 * Conditional theme classes based on state
 */
export function conditionalTheme(
  condition: boolean,
  trueClasses: ClassValue,
  falseClasses: ClassValue
): string {
  return cn(condition ? trueClasses : falseClasses);
}

/**
 * Theme-aware gradient backgrounds
 */
export const gradients = {
  orange: 'from-orange-50 to-orange-100 dark:from-orange-900/30 dark:to-orange-800/30',
  blue: 'from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-800/30',
  green: 'from-green-50 to-green-100 dark:from-green-900/30 dark:to-green-800/30',
  yellow: 'from-yellow-50 to-yellow-100 dark:from-yellow-900/30 dark:to-yellow-800/30',
  gray: 'from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700',
} as const;

/**
 * Common hover states
 */
export const hover = {
  card: 'hover:shadow-md dark:hover:shadow-lg',
  button: 'hover:opacity-90',
  link: 'hover:underline',
  scale: 'hover:scale-105 transition-transform',
} as const;

