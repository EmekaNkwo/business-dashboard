"use client";

import Link from "next/link";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import { cn, text, bg } from "@/lib/theme";

interface MobileMenuProps {
  trigger: React.ReactNode;
  pathname: string;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({ trigger, pathname }) => {
  const navItems = [
    { href: "/", label: "Dashboard" },
    { href: "/activity", label: "Activity" },
    { href: "/wallets", label: "Wallets" },
    { href: "/reports", label: "Reports" },
    { href: "/receipts", label: "Receipts" },
    { href: "/investments", label: "Investments" },
    { href: "/forecasting", label: "Forecasting" },
    { href: "/insights", label: "Insights" },
    { href: "/integrations", label: "Integrations" },
    { href: "/notifications", label: "Notifications" },
    { href: "/settings", label: "Settings" },
  ];

  return (
    <Sheet>
      <SheetTrigger asChild>{trigger}</SheetTrigger>
      <SheetContent side="left" className="w-80">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-3">
            <div className="w-8 h-8 bg-orange-500 rounded flex items-center justify-center">
              <div className="w-2 h-2 bg-white rounded-full"></div>
            </div>
            <span className={cn("text-xl font-semibold", text.primary)}>InvestIQ</span>
          </SheetTitle>
        </SheetHeader>

        <nav className="mt-8 flex flex-col gap-2">
          {navItems.map((item) => (
            <SheetClose key={item.href} asChild>
              <Link
                href={item.href}
                className={cn(
                  "px-4 py-3 rounded-lg text-base font-medium transition-colors",
                  pathname === item.href
                    ? "bg-black dark:bg-orange-600 text-white"
                    : cn(text.secondary, "hover:bg-gray-100 dark:hover:bg-gray-700")
                )}
              >
                {item.label}
              </Link>
            </SheetClose>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  );
};

