'use client';

import { X, LucideIcon } from 'lucide-react';
import { ReactNode, useRef, useEffect } from 'react';

export interface BaseDropdownProps {
  isOpen: boolean;
  onClose: () => void;
  title?: ReactNode;
  icon?: LucideIcon;
  children: ReactNode;
  width?: 'sm' | 'md' | 'lg' | 'xl';
  position?: 'left' | 'right';
  className?: string;
  showHeader?: boolean;
  footer?: ReactNode;
}

const widthClasses = {
  sm: 'w-48',
  md: 'w-64',
  lg: 'w-80',
  xl: 'w-96',
};

export const BaseDropdown: React.FC<BaseDropdownProps> = ({
  isOpen,
  onClose,
  title,
  icon: Icon,
  children,
  width = 'md',
  position = 'right',
  className = '',
  showHeader = true,
  footer,
}) => {
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const getPositionClasses = () => {
    if (position === 'left') {
      return 'left-full ml-4 top-0';
    }
    return `${position === 'right' ? 'right-0' : 'left-0'} top-full mt-2`;
  };

  return (
    <div
      ref={dropdownRef}
      className={`absolute ${getPositionClasses()} ${widthClasses[width]} bg-white rounded-lg shadow-xl border border-gray-200 z-50 ${className}`}
    >
      {showHeader && (title || Icon) && (
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {Icon && <Icon className="w-5 h-5 text-gray-600" />}
            {title && (
              <h3 className="font-semibold text-gray-900">
                {typeof title === 'string' ? title : title}
              </h3>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label="Close"
          >
            <X className="w-4 h-4 text-gray-600" />
          </button>
        </div>
      )}

      <div className={footer ? 'max-h-96 overflow-y-auto' : ''}>{children}</div>

      {footer && (
        <div className="p-3 border-t border-gray-200">{footer}</div>
      )}
    </div>
  );
};

