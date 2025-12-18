import { LucideIcon } from 'lucide-react';
import Link from 'next/link';
import { ReactNode } from 'react';
import { components, text, cn } from '@/lib/theme';

export interface DropdownMenuItemProps {
  icon?: LucideIcon;
  label: string;
  description?: string;
  onClick?: () => void;
  href?: string;
  danger?: boolean;
  rightElement?: ReactNode;
}

export const DropdownMenuItem: React.FC<DropdownMenuItemProps> = ({
  icon: Icon,
  label,
  description,
  onClick,
  href,
  danger = false,
  rightElement,
}) => {
  const baseStyles = cn(
    'w-full flex items-center gap-3 px-4 py-3 transition-colors text-left',
    components.dropdown.item,
    danger ? cn(text.error, 'hover:text-red-700 dark:hover:text-red-300') : text.label
  );

  const content = (
    <>
      {Icon && <Icon className="w-5 h-5" />}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium">{label}</p>
        {description && <p className={cn('text-xs', text.tertiary)}>{description}</p>}
      </div>
      {rightElement && <div className="ml-auto">{rightElement}</div>}
    </>
  );

  if (href && href !== '#') {
    return (
      <Link href={href} onClick={onClick} className={baseStyles}>
        {content}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={baseStyles}>
      {content}
    </button>
  );
};

