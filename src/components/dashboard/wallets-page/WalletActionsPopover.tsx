"use client";

import { useState } from "react";
import { Edit, Trash2, Copy, Eye, Settings } from "lucide-react";
import { DropdownPopover } from "../../ui/DropdownPopover";
import { DropdownMenuItem } from "../../ui/DropdownMenuItem";
import { Wallet } from "./walletsData";
import * as PopoverPrimitive from "@radix-ui/react-popover";

interface WalletActionsPopoverProps {
  trigger: React.ReactNode;
  wallet: Wallet;
  onEdit?: (wallet: Wallet) => void;
  onDelete?: (wallet: Wallet) => void;
  onViewDetails?: (wallet: Wallet) => void;
  onCopy?: (wallet: Wallet) => void;
  onSettings?: (wallet: Wallet) => void;
}

export const WalletActionsPopover: React.FC<WalletActionsPopoverProps> = ({
  trigger,
  wallet,
  onEdit,
  onDelete,
  onViewDetails,
  onCopy,
  onSettings,
}) => {
  const [open, setOpen] = useState(false);

  const handleCopy = () => {
    const walletInfo = `${wallet.name} - ${wallet.accountNumber || wallet.cardNumber || "N/A"}`;
    navigator.clipboard.writeText(walletInfo);
    onCopy?.(wallet);
    setOpen(false);
  };

  const handleAction = (action: () => void) => {
    action();
    setOpen(false);
  };

  const menuItems = [
    {
      icon: Eye,
      label: "View Details",
      onClick: () => handleAction(() => onViewDetails?.(wallet)),
    },
    {
      icon: Edit,
      label: "Edit Wallet",
      onClick: () => handleAction(() => onEdit?.(wallet)),
    },
    {
      icon: Copy,
      label: "Copy Wallet Info",
      onClick: handleCopy,
    },
    {
      icon: Settings,
      label: "Wallet Settings",
      onClick: () => handleAction(() => onSettings?.(wallet)),
    },
    {
      icon: Trash2,
      label: "Delete Wallet",
      onClick: () => handleAction(() => onDelete?.(wallet)),
      danger: true,
    },
  ];

  return (
    <PopoverPrimitive.Root open={open} onOpenChange={setOpen}>
      <PopoverPrimitive.Trigger asChild>{trigger}</PopoverPrimitive.Trigger>
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Content
          side="bottom"
          align="end"
          className="w-48 p-0 bg-white rounded-lg shadow-xl border border-gray-200 z-50"
          sideOffset={8}
        >
          <div className="py-2">
            {menuItems.map((item, index) => (
              <PopoverPrimitive.Close key={index} asChild>
                <button
                  onClick={item.onClick}
                  className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors text-left ${
                    item.danger ? "text-red-600 hover:text-red-700" : "text-gray-700"
                  }`}
                >
                  {item.icon && <item.icon className="w-5 h-5" />}
                  <span className="text-sm font-medium">{item.label}</span>
                </button>
              </PopoverPrimitive.Close>
            ))}
          </div>
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  );
};

