export interface SettingItem {
  id: string;
  label: string;
  description?: string;
  type: 'toggle' | 'select' | 'input' | 'button' | 'link';
  value?: boolean | string;
  options?: { label: string; value: string }[];
  icon?: string;
  action?: () => void;
}

export interface SettingsSection {
  id: string;
  title: string;
  description?: string;
  items: SettingItem[];
}

export const settingsSections: SettingsSection[] = [
  {
    id: 'profile',
    title: 'Profile Settings',
    description: 'Manage your personal information and preferences',
    items: [
      {
        id: 'name',
        label: 'Full Name',
        description: 'Your display name',
        type: 'input',
        value: 'Uzul',
        icon: '👤',
      },
      {
        id: 'email',
        label: 'Email Address',
        description: 'Your primary email',
        type: 'input',
        value: 'uzul@investiq.com',
        icon: '📧',
      },
      {
        id: 'phone',
        label: 'Phone Number',
        description: 'Your contact number',
        type: 'input',
        value: '+1 (555) 123-4567',
        icon: '📱',
      },
      {
        id: 'timezone',
        label: 'Timezone',
        description: 'Your local timezone',
        type: 'select',
        value: 'America/New_York',
        options: [
          { label: 'America/New_York', value: 'America/New_York' },
          { label: 'America/Los_Angeles', value: 'America/Los_Angeles' },
          { label: 'Europe/London', value: 'Europe/London' },
          { label: 'Asia/Tokyo', value: 'Asia/Tokyo' },
        ],
        icon: '🌍',
      },
    ],
  },
  {
    id: 'security',
    title: 'Security & Privacy',
    description: 'Control your account security settings',
    items: [
      {
        id: '2fa',
        label: 'Two-Factor Authentication',
        description: 'Add an extra layer of security',
        type: 'toggle',
        value: true,
        icon: '🔐',
      },
      {
        id: 'biometric',
        label: 'Biometric Login',
        description: 'Use fingerprint or face ID',
        type: 'toggle',
        value: false,
        icon: '👆',
      },
      {
        id: 'session-timeout',
        label: 'Session Timeout',
        description: 'Auto-logout after inactivity',
        type: 'select',
        value: '30',
        options: [
          { label: '15 minutes', value: '15' },
          { label: '30 minutes', value: '30' },
          { label: '1 hour', value: '60' },
          { label: 'Never', value: '0' },
        ],
        icon: '⏱️',
      },
      {
        id: 'change-password',
        label: 'Change Password',
        description: 'Update your account password',
        type: 'button',
        icon: '🔑',
      },
    ],
  },
  {
    id: 'notifications',
    title: 'Notifications',
    description: 'Manage how you receive notifications',
    items: [
      {
        id: 'email-notifications',
        label: 'Email Notifications',
        description: 'Receive updates via email',
        type: 'toggle',
        value: true,
        icon: '📬',
      },
      {
        id: 'push-notifications',
        label: 'Push Notifications',
        description: 'Receive browser push notifications',
        type: 'toggle',
        value: true,
        icon: '🔔',
      },
      {
        id: 'transaction-alerts',
        label: 'Transaction Alerts',
        description: 'Get notified about transactions',
        type: 'toggle',
        value: true,
        icon: '💳',
      },
      {
        id: 'security-alerts',
        label: 'Security Alerts',
        description: 'Important security notifications',
        type: 'toggle',
        value: true,
        icon: '🛡️',
      },
      {
        id: 'marketing',
        label: 'Marketing Emails',
        description: 'Receive promotional content',
        type: 'toggle',
        value: false,
        icon: '📢',
      },
    ],
  },
  {
    id: 'preferences',
    title: 'Preferences',
    description: 'Customize your dashboard experience',
    items: [
      {
        id: 'theme',
        label: 'Theme',
        description: 'Choose your preferred theme',
        type: 'select',
        value: 'light',
        options: [
          { label: 'Light', value: 'light' },
          { label: 'Dark', value: 'dark' },
          { label: 'Auto', value: 'auto' },
        ],
        icon: '🎨',
      },
      {
        id: 'currency',
        label: 'Default Currency',
        description: 'Your primary currency',
        type: 'select',
        value: 'USD',
        options: [
          { label: 'USD ($)', value: 'USD' },
          { label: 'EUR (€)', value: 'EUR' },
          { label: 'GBP (£)', value: 'GBP' },
          { label: 'JPY (¥)', value: 'JPY' },
        ],
        icon: '💵',
      },
      {
        id: 'language',
        label: 'Language',
        description: 'Select your preferred language',
        type: 'select',
        value: 'en',
        options: [
          { label: 'English', value: 'en' },
          { label: 'Spanish', value: 'es' },
          { label: 'French', value: 'fr' },
          { label: 'German', value: 'de' },
        ],
        icon: '🌐',
      },
      {
        id: 'date-format',
        label: 'Date Format',
        description: 'How dates are displayed',
        type: 'select',
        value: 'MM/DD/YYYY',
        options: [
          { label: 'MM/DD/YYYY', value: 'MM/DD/YYYY' },
          { label: 'DD/MM/YYYY', value: 'DD/MM/YYYY' },
          { label: 'YYYY-MM-DD', value: 'YYYY-MM-DD' },
        ],
        icon: '📅',
      },
    ],
  },
  {
    id: 'data',
    title: 'Data & Privacy',
    description: 'Manage your data and privacy settings',
    items: [
      {
        id: 'export-data',
        label: 'Export Data',
        description: 'Download your account data',
        type: 'button',
        icon: '📥',
      },
      {
        id: 'delete-account',
        label: 'Delete Account',
        description: 'Permanently delete your account',
        type: 'button',
        icon: '🗑️',
      },
    ],
  },
];

