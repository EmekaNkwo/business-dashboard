'use client';

import { X } from 'lucide-react';
import { ReactNode, useRef, useEffect } from 'react';
import { components, text, cn } from '@/lib/theme';

export interface BaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  showCloseButton?: boolean;
  footer?: ReactNode;
  overlayOpacity?: number;
}

const maxWidthClasses = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
  xl: 'max-w-xl',
  '2xl': 'max-w-2xl',
};

export const BaseModal: React.FC<BaseModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  maxWidth = 'md',
  showCloseButton = true,
  footer,
  overlayOpacity = 30,
}) => {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className={components.modal.overlay}
      style={{ backgroundColor: `rgba(0, 0, 0, ${overlayOpacity / 100})` }}
    >
      <div
        ref={modalRef}
        className={cn(
          components.modal.container,
          maxWidthClasses[maxWidth],
          'max-h-[90vh] overflow-y-auto'
        )}
      >
        {(title || showCloseButton) && (
          <div className={components.modal.header}>
            {title && <h2 className={cn('text-xl font-semibold', text.primary)}>{title}</h2>}
            {showCloseButton && (
              <button
                onClick={onClose}
                className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors ml-auto"
                aria-label="Close"
              >
                <X className={cn('w-5 h-5', text.secondary)} />
              </button>
            )}
          </div>
        )}

        <div className={components.modal.body}>{children}</div>

        {footer && (
          <div className={components.modal.footer}>{footer}</div>
        )}
      </div>
    </div>
  );
};

