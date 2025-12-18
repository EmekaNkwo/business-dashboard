# Theme System Guide

This guide explains how to use the centralized theme system for implementing dark/light mode across components.

## Overview

The theme system is centralized in `src/lib/theme.ts` and provides:
- Reusable theme-aware class combinations
- Consistent color schemes
- Common component patterns
- Helper utilities

## Quick Start

### 1. Import Theme Utilities

```tsx
import { components, bg, text, border, theme, cn } from '@/lib/theme';
```

### 2. Use Pre-built Component Classes

```tsx
// Instead of:
<div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6">

// Use:
<div className={components.card}>
  {/* Your content */}
</div>
```

### 3. Use Theme Tokens

```tsx
// Backgrounds
<div className={bg.page}>        // Page background
<div className={bg.card}>        // Card background
<div className={bg.input}>        // Input background

// Text colors
<p className={text.primary}>      // Primary text
<p className={text.secondary}>   // Secondary text
<p className={text.muted}>       // Muted text

// Borders
<div className={border.default}> // Default border
<div className={border.accent}>  // Accent border
```

## Common Patterns

### Cards

```tsx
import { components } from '@/lib/theme';

// Basic card
<div className={components.card}>
  <h3 className={text.primary}>Title</h3>
  <p className={text.secondary}>Content</p>
</div>

// Card with hover
<div className={components.cardHover}>
  {/* Content */}
</div>
```

### Buttons

```tsx
import { components } from '@/lib/theme';

// Primary button
<button className={components.button.primary}>
  Submit
</button>

// Secondary button
<button className={components.button.secondary}>
  Cancel
</button>

// Outline button
<button className={components.button.outline}>
  Learn More
</button>
```

### Inputs

```tsx
import { components, text } from '@/lib/theme';

<div>
  <label className={text.label}>Email</label>
  <input 
    type="text"
    className={components.input}
    placeholder="Enter email"
  />
</div>
```

### Selection Buttons (Type/Status Selectors)

```tsx
import { components, conditionalTheme } from '@/lib/theme';

{types.map((type) => (
  <button
    key={type.value}
    className={cn(
      components.selectionButton.base,
      conditionalTheme(
        selected === type.value,
        components.selectionButton.selected,
        components.selectionButton.unselected
      )
    )}
  >
    {type.label}
  </button>
))}
```

### Modals

```tsx
import { components } from '@/lib/theme';

<div className={components.modal.overlay}>
  <div className={components.modal.container}>
    <div className={components.modal.header}>
      <h2 className={text.primary}>Modal Title</h2>
    </div>
    <div className={components.modal.body}>
      {/* Content */}
    </div>
    <div className={components.modal.footer}>
      {/* Footer buttons */}
    </div>
  </div>
</div>
```

## Advanced Usage

### Combining Classes

```tsx
import { components, text, border, cn } from '@/lib/theme';

// Combine multiple theme utilities
<div className={cn(
  components.card,
  border.accent,
  'custom-class'
)}>
  <h3 className={text.primary}>Title</h3>
</div>
```

### Conditional Theming

```tsx
import { conditionalTheme, components } from '@/lib/theme';

<button className={conditionalTheme(
  isActive,
  components.button.primary,
  components.button.secondary
)}>
  Toggle
</button>
```

### Custom Theme Function

```tsx
import { theme } from '@/lib/theme';

// The theme() function is an alias for cn() with better naming
<div className={theme(
  components.card,
  'mt-4',
  'custom-class'
)}>
  Content
</div>
```

## Migration Guide

### Before (Manual Dark Mode Classes)

```tsx
<div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6">
  <h3 className="text-gray-900 dark:text-white">Title</h3>
  <p className="text-gray-600 dark:text-gray-400">Content</p>
  <button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg">
    Submit
  </button>
</div>
```

### After (Using Theme System)

```tsx
import { components, text } from '@/lib/theme';

<div className={components.card}>
  <h3 className={text.primary}>Title</h3>
  <p className={text.secondary}>Content</p>
  <button className={components.button.primary}>
    Submit
  </button>
</div>
```

## Available Theme Tokens

### Backgrounds (`bg`)
- `bg.page` - Page background
- `bg.card` - Card background
- `bg.input` - Input background
- `bg.modal` - Modal background
- `bg.button.primary` - Primary button
- `bg.button.secondary` - Secondary button

### Text Colors (`text`)
- `text.primary` - Primary text (headings)
- `text.secondary` - Secondary text (body)
- `text.tertiary` - Tertiary text
- `text.muted` - Muted text
- `text.label` - Form labels
- `text.error` - Error text
- `text.success` - Success text

### Borders (`border`)
- `border.default` - Default border
- `border.light` - Light border
- `border.medium` - Medium border
- `border.accent` - Accent border (orange)
- `border.error` - Error border

### Shadows (`shadow`)
- `shadow.sm` - Small shadow
- `shadow.md` - Medium shadow
- `shadow.lg` - Large shadow
- `shadow.xl` - Extra large shadow

### Gradients (`gradients`)
- `gradients.orange` - Orange gradient
- `gradients.blue` - Blue gradient
- `gradients.green` - Green gradient
- `gradients.yellow` - Yellow gradient
- `gradients.gray` - Gray gradient

## Best Practices

1. **Always use theme utilities** instead of hardcoding dark mode classes
2. **Combine with `cn()`** for additional custom classes
3. **Use semantic names** like `text.primary` instead of color names
4. **Extend the theme** in `theme.ts` if you need new patterns
5. **Test both themes** when implementing new components

## Extending the Theme

To add new theme tokens, edit `src/lib/theme.ts`:

```ts
export const myNewToken = {
  custom: 'bg-custom-light dark:bg-custom-dark',
  // ... more tokens
} as const;
```

Then use it in components:

```tsx
import { myNewToken } from '@/lib/theme';

<div className={myNewToken.custom}>
  Content
</div>
```

## Examples

See the example components:
- `src/components/ui/ThemeAwareCard.tsx`
- `src/components/ui/ThemeAwareButton.tsx`

These demonstrate how to build components using the centralized theme system.

