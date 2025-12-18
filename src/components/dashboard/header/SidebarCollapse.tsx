'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';

interface SidebarCollapseProps {
  isCollapsed: boolean;
  onToggle: () => void;
}

export const SidebarCollapse: React.FC<SidebarCollapseProps> = ({
  isCollapsed,
  onToggle,
}) => {
  return (
    <button
      onClick={onToggle}
      className="w-10 h-10 rounded-full bg-white dark:bg-gray-800 shadow-md dark:shadow-lg flex items-center justify-center cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors border border-gray-200 dark:border-gray-700"
      aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
    >
      {isCollapsed ? (
        <ChevronRight className="w-5 h-5 text-gray-600 dark:text-gray-400" />
      ) : (
        <ChevronLeft className="w-5 h-5 text-gray-600 dark:text-gray-400" />
      )}
    </button>
  );
};

