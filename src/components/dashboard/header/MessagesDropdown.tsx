'use client';

import { MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { DropdownPopover } from '../../ui/DropdownPopover';
import { text, border, bg, cn } from '@/lib/theme';

export interface Message {
  id: string;
  sender: string;
  avatar?: string;
  message: string;
  time: string;
  unread: boolean;
}

const mockMessages: Message[] = [
  {
    id: '1',
    sender: 'Sarah Johnson',
    message: 'Thanks for the quick response on the investment proposal!',
    time: '2 min ago',
    unread: true,
  },
  {
    id: '2',
    sender: 'Michael Chen',
    message: 'Can we schedule a meeting to discuss the portfolio?',
    time: '1 hour ago',
    unread: true,
  },
  {
    id: '3',
    sender: 'Support Team',
    message: 'Your account verification has been completed.',
    time: '3 hours ago',
    unread: false,
  },
  {
    id: '4',
    sender: 'David Wilson',
    message: 'The quarterly report is ready for review.',
    time: '1 day ago',
    unread: false,
  },
];

interface MessagesDropdownProps {
  trigger: React.ReactNode;
}

export const MessagesDropdown: React.FC<MessagesDropdownProps> = ({
  trigger,
}) => {
  const [messages] = useState<Message[]>(mockMessages);

  const unreadCount = messages.filter((m) => m.unread).length;

  return (
    <DropdownPopover
      trigger={trigger}
      title={
        <div className="flex items-center gap-2">
          Messages
          {unreadCount > 0 && (
            <span className="px-2 py-0.5 bg-orange-500 text-white text-xs font-medium rounded-full">
              {unreadCount}
            </span>
          )}
        </div>
      }
      icon={MessageCircle}
      width="lg"
      side="bottom"
      align="end"
      footer={
        <button className={cn('w-full text-sm font-medium text-center', 'text-orange-600 dark:text-orange-400 hover:text-orange-700 dark:hover:text-orange-500')}>
          View all messages
        </button>
      }
    >
      {messages.length === 0 ? (
        <div className="p-8 text-center">
          <p className={cn('text-sm', text.tertiary)}>No messages</p>
        </div>
      ) : (
        <div className={cn('divide-y', border.default)}>
          {messages.map((message) => (
            <div
              key={message.id}
              className={cn(
                'p-4 cursor-pointer transition-colors',
                'hover:bg-gray-50 dark:hover:bg-gray-700',
                message.unread && 'bg-blue-50/50 dark:bg-blue-900/20'
              )}
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-400 flex items-center justify-center text-white text-sm font-semibold flex-shrink-0">
                  {message.sender.split(' ').map((n) => n[0]).join('')}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <p className={cn('text-sm font-semibold', text.primary)}>
                      {message.sender}
                    </p>
                    {message.unread && (
                      <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                    )}
                  </div>
                  <p className={cn('text-sm line-clamp-2 mb-1', text.secondary)}>
                    {message.message}
                  </p>
                  <p className={cn('text-xs', text.tertiary)}>{message.time}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </DropdownPopover>
  );
};
