/**
 * Migration Example: Before and After
 * 
 * This file demonstrates how to migrate from manual dark mode classes
 * to the centralized theme system.
 */

// ============================================
// BEFORE: Manual Dark Mode Classes
// ============================================
export const OldComponent = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm p-6">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
          Title
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          Description text here
        </p>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
            Cancel
          </button>
          <button className="px-4 py-2 text-sm font-medium text-white bg-orange-500 rounded-lg hover:bg-orange-600 transition-colors">
            Submit
          </button>
        </div>
      </div>
    </div>
  );
};

// ============================================
// AFTER: Using Centralized Theme System
// ============================================
import { components, text, bg, cn } from '@/lib/theme';

export const NewComponent = () => {
  return (
    <div className={bg.page}>
      <div className={components.card}>
        <h3 className={cn('text-xl font-semibold mb-2', text.primary)}>
          Title
        </h3>
        <p className={cn('text-sm mb-4', text.secondary)}>
          Description text here
        </p>
        <div className="flex items-center gap-3">
          <button className={components.button.secondary}>
            Cancel
          </button>
          <button className={components.button.primary}>
            Submit
          </button>
        </div>
      </div>
    </div>
  );
};

// ============================================
// EXAMPLE: Selection Buttons
// ============================================

// BEFORE
export const OldSelectionButtons = () => {
  const [selected, setSelected] = useState('option1');
  
  return (
    <div className="grid grid-cols-3 gap-2">
      {['option1', 'option2', 'option3'].map((option) => (
        <button
          key={option}
          className={`p-3 border-2 rounded-lg transition-colors ${
            selected === option
              ? 'border-orange-500 dark:border-orange-500 bg-orange-50 dark:bg-orange-900/30'
              : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
          }`}
          onClick={() => setSelected(option)}
        >
          <p className={`text-xs font-medium ${
            selected === option
              ? 'text-gray-700 dark:text-gray-200'
              : 'text-gray-700 dark:text-gray-300'
          }`}>
            {option}
          </p>
        </button>
      ))}
    </div>
  );
};

// AFTER
import { components, conditionalTheme } from '@/lib/theme';
import { useState } from 'react';

export const NewSelectionButtons = () => {
  const [selected, setSelected] = useState('option1');
  
  return (
    <div className="grid grid-cols-3 gap-2">
      {['option1', 'option2', 'option3'].map((option) => (
        <button
          key={option}
          className={cn(
            components.selectionButton.base,
            conditionalTheme(
              selected === option,
              components.selectionButton.selected,
              components.selectionButton.unselected
            )
          )}
          onClick={() => setSelected(option)}
        >
          <p className={cn('text-xs font-medium', text.label)}>
            {option}
          </p>
        </button>
      ))}
    </div>
  );
};

