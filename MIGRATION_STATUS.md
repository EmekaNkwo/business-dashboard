# Theme Migration Status

This document tracks the migration of components to use the centralized theme system.

## ✅ Completed

### Core UI Components
- [x] `src/components/ui/Card.tsx`
- [x] `src/components/ui/Button.tsx`
- [x] `src/components/ui/Input.tsx`
- [x] `src/components/ui/BaseModal.tsx`
- [x] `src/components/ui/DropdownPopover.tsx`
- [x] `src/components/ui/DropdownMenuItem.tsx`

### Page Components
- [x] `src/app/page.tsx`
- [x] `src/components/dashboard/activity-page/ActivityPage.tsx`
- [x] `src/components/dashboard/settings-page/SettingsPage.tsx`
- [x] `src/components/dashboard/wallets-page/WalletsPage.tsx`

### Summary Components
- [x] `src/components/dashboard/summary/SummaryHeader.tsx`
- [x] `src/components/dashboard/summary/SummaryMetrics.tsx`
- [x] `src/components/dashboard/summary/AverageCards.tsx`

### Other
- [x] `src/components/ThemeToggle.tsx`

## 🔄 In Progress

### Dashboard Section Components
- [ ] `src/components/dashboard/summary/SummarySection.tsx`
- [ ] `src/components/dashboard/summary/SummaryChart.tsx`
- [ ] `src/components/dashboard/activity/ActivitySection.tsx`
- [ ] `src/components/dashboard/activity/ActivitySectionHeader.tsx`
- [ ] `src/components/dashboard/activity/ActivityCard.tsx`
- [ ] `src/components/dashboard/transactions/TransactionHistory.tsx`
- [ ] `src/components/dashboard/transactions/TransactionHeader.tsx`
- [ ] `src/components/dashboard/transactions/TransactionTable.tsx`
- [ ] `src/components/dashboard/transactions/TransactionRow.tsx`

## 📋 Pending

### Header & Navigation
- [ ] `src/components/dashboard/Header.tsx`
- [ ] `src/components/dashboard/header/MessagesDropdown.tsx`
- [ ] `src/components/dashboard/header/NotificationsDropdown.tsx`
- [ ] `src/components/dashboard/header/UserProfileDropdown.tsx`
- [ ] `src/components/dashboard/header/SidebarSearch.tsx`
- [ ] `src/components/dashboard/header/SidebarShare.tsx`
- [ ] `src/components/dashboard/header/SidebarCalendar.tsx`
- [ ] `src/components/dashboard/header/SidebarFavorites.tsx`
- [ ] `src/components/dashboard/header/SidebarSecurity.tsx`
- [ ] `src/components/dashboard/header/SidebarCollapse.tsx`

### Modals & Forms
- [ ] `src/components/dashboard/header/AddCardModal.tsx`
- [ ] `src/components/dashboard/wallets-page/AddWalletModal.tsx`

### Business Prompt
- [ ] `src/components/dashboard/business-prompt/BusinessPromptHeader.tsx`
- [ ] `src/components/dashboard/business-prompt/PromptCard.tsx`

### Activity Page
- [ ] `src/components/dashboard/activity-page/ActivityCard.tsx`
- [ ] `src/components/dashboard/activity-page/ActivityFilters.tsx`
- [ ] `src/components/dashboard/activity-page/ActivityList.tsx`

### Settings
- [ ] `src/components/dashboard/settings-page/SettingsProfile.tsx`
- [ ] `src/components/dashboard/settings-page/SettingsSection.tsx`
- [ ] `src/components/dashboard/settings-page/SettingItem.tsx`

### Wallets
- [ ] `src/components/dashboard/wallets-page/WalletCard.tsx`
- [ ] `src/components/dashboard/wallets-page/WalletList.tsx`
- [ ] `src/components/dashboard/wallets-page/WalletFilters.tsx`

## Migration Pattern

For each component, replace:
```tsx
// Before
className="bg-white dark:bg-gray-800 text-gray-900 dark:text-white"

// After
import { bg, text, cn } from '@/lib/theme';
className={cn(bg.card, text.primary)}
```

## Quick Reference

- `bg.page` - Page background
- `bg.card` - Card background
- `text.primary` - Primary text
- `text.secondary` - Secondary text
- `border.default` - Default border
- `components.card` - Full card component classes
- `components.button.primary` - Primary button classes

