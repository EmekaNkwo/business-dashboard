"use client";

import { X, LucideIcon } from "lucide-react";
import { ReactNode, useState } from "react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import * as PopoverPrimitive from "@radix-ui/react-popover";
import { components, text, cn, bg, border } from "@/lib/theme";

export interface DropdownPopoverProps {
  trigger: ReactNode;
  title?: string | ReactNode;
  icon?: LucideIcon;
  children: ReactNode;
  side?: "top" | "right" | "bottom" | "left";
  align?: "start" | "center" | "end";
  width?: "sm" | "md" | "lg" | "xl";
  footer?: ReactNode;
  showCloseButton?: boolean;
  showHeader?: boolean;
  className?: string;
}

const widthClasses = {
  sm: "w-48",
  md: "w-64",
  lg: "w-80",
  xl: "w-96",
};

export const DropdownPopover: React.FC<DropdownPopoverProps> = ({
  trigger,
  title,
  icon: Icon,
  children,
  side = "bottom",
  align = "end",
  width = "md",
  footer,
  showCloseButton = true,
  showHeader = true,
  className = "",
}) => {
  const [open, setOpen] = useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>{trigger}</PopoverTrigger>
      <PopoverContent
        side={side}
        align={align}
        className={cn(
          widthClasses[width],
          "p-0",
          components.dropdown.container,
          className
        )}
        sideOffset={8}
      >
        {showHeader && (title || Icon || showCloseButton) && (
          <div
            className={cn(
              components.dropdown.container,
              "p-4 border-b flex items-center justify-between"
            )}
          >
            <div className="flex items-center gap-2 flex-1">
              {Icon && <Icon className={cn("w-5 h-5", text.secondary)} />}
              {title && (
                <h3 className={cn("font-semibold", text.primary)}>
                  {typeof title === "string" ? title : title}
                </h3>
              )}
            </div>
            {showCloseButton && (
              <PopoverPrimitive.Close asChild>
                <button
                  className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors ml-2"
                  aria-label="Close"
                >
                  <X className={cn("w-4 h-4", text.secondary)} />
                </button>
              </PopoverPrimitive.Close>
            )}
          </div>
        )}

        <div
          className={cn(footer ? "max-h-96 overflow-y-auto" : "", bg.dropdown)}
        >
          {children}
        </div>

        {footer && (
          <div className={cn("p-3 border-t", bg.dropdown, border.default)}>
            {footer}
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
};
