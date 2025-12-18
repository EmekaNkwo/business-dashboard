'use client';

import { User, Settings, LogOut, CreditCard, HelpCircle } from 'lucide-react';
import { DropdownPopover } from '../../ui/DropdownPopover';
import { DropdownMenuItem } from '../../ui/DropdownMenuItem';
import { bg, text, border, cn } from '@/lib/theme';

interface UserProfileDropdownProps {
  trigger: React.ReactNode;
}

export const UserProfileDropdown: React.FC<UserProfileDropdownProps> = ({
  trigger,
}) => {
  const menuItems = [
    {
      icon: User,
      label: 'My Profile',
      href: '/settings',
      onClick: () => console.log('Profile clicked'),
    },
    {
      icon: CreditCard,
      label: 'Billing & Plans',
      href: '#',
      onClick: () => console.log('Billing clicked'),
    },
    {
      icon: Settings,
      label: 'Settings',
      href: '/settings',
      onClick: () => console.log('Settings clicked'),
    },
    {
      icon: HelpCircle,
      label: 'Help & Support',
      href: '#',
      onClick: () => console.log('Help clicked'),
    },
    {
      icon: LogOut,
      label: 'Sign Out',
      href: '#',
      onClick: () => console.log('Sign out clicked'),
      danger: true,
    },
  ];

  return (
    <DropdownPopover
      trigger={trigger}
      width="md"
      side="bottom"
      align="end"
      showHeader={false}
    >
      {/* User Info */}
      <div className={cn('p-4 border-b', bg.dropdown, border.default)}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-white font-semibold">
            UZ
          </div>
          <div className="flex-1 min-w-0">
            <p className={cn('text-sm font-semibold truncate', text.primary)}>Uzul</p>
            <p className={cn('text-xs truncate', text.tertiary)}>uzul@investiq.com</p>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className={cn('py-2', bg.dropdown)}>
        {menuItems.map((item, index) => (
          <DropdownMenuItem
            key={index}
            icon={item.icon}
            label={item.label}
            href={item.href}
            onClick={item.onClick}
            danger={item.danger}
          />
        ))}
      </div>
    </DropdownPopover>
  );
};
