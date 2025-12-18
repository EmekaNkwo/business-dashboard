"use client";

import { Share2, Copy, Mail, Link2, Download, X } from "lucide-react";
import { useState } from "react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { DropdownMenuItem } from "../../ui/DropdownMenuItem";
import { bg, text, border, cn } from '@/lib/theme';

interface SidebarShareProps {
  children: React.ReactNode;
}

export const SidebarShare: React.FC<SidebarShareProps> = ({ children }) => {
  const [copied, setCopied] = useState(false);
  const [open, setOpen] = useState(false);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareOptions = [
    {
      icon: Copy,
      label: "Copy Link",
      onClick: handleCopyLink,
    },
    {
      icon: Mail,
      label: "Email",
      onClick: () => console.log("Email share"),
    },
    {
      icon: Link2,
      label: "Share via Link",
      onClick: () => console.log("Share link"),
    },
    {
      icon: Download,
      label: "Export Data",
      onClick: () => console.log("Export data"),
    },
  ];

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>{children}</PopoverTrigger>
      <PopoverContent
        side="right"
        align="start"
        className="w-64 p-0"
        sideOffset={16}
      >
        <div className={cn('p-4 border-b flex items-center justify-between', bg.dropdown, border.default)}>
          <div className="flex items-center gap-2">
            <Share2 className={cn('w-5 h-5', text.secondary)} />
            <h3 className={cn('font-semibold', text.primary)}>Share</h3>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            <X className={cn('w-4 h-4', text.secondary)} />
          </button>
        </div>
        <div className={cn('py-2', bg.dropdown)}>
          {shareOptions.map((option, index) => (
            <DropdownMenuItem
              key={index}
              icon={option.icon}
              label={option.label}
              onClick={() => {
                option.onClick();
                setOpen(false);
              }}
              rightElement={
                option.label === "Copy Link" && copied ? (
                  <span className={cn('text-xs', text.success)}>Copied!</span>
                ) : undefined
              }
            />
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
};
