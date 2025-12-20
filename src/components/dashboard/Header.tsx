"use client";

import {
  Menu,
  Filter,
  Download,
  Plus,
  Bell,
  MessageCircle,
  Search,
  Share2,
  Calendar,
  Star,
  Shield,
  Settings,
} from "lucide-react";
import { Button } from "../ui/Button";
import Link from "next/link";
import { bg, text, border, components, shadow, cn } from "@/lib/theme";
import { MessagesDropdown } from "./header/MessagesDropdown";
import { NotificationsDropdown } from "./header/NotificationsDropdown";
import { UserProfileDropdown } from "./header/UserProfileDropdown";
import { SidebarSearch } from "./header/SidebarSearch";
import { SidebarShare } from "./header/SidebarShare";
import { SidebarCalendar } from "./header/SidebarCalendar";
import { SidebarFavorites } from "./header/SidebarFavorites";
import { SidebarSecurity } from "./header/SidebarSecurity";
import { SidebarCollapse } from "./header/SidebarCollapse";
import { useHeader } from "./header/useHeader";
import { FilterDropdown } from "./header/FilterDropdown";
import { ExportDropdown } from "./header/ExportDropdown";
import { AddCardModal, CardData } from "./header/AddCardModal";
import { MobileMenu } from "./header/MobileMenu";
import { ThemeToggle } from "../ThemeToggle";

interface HeaderProps {
  title?: string;
  subtitle?: string;
  showActionButtons?: boolean;
  onSearch?: (query: string) => void;
  onFilterClick?: () => void;
  onCustomizeClick?: () => void;
}

export const Header = ({
  title,
  subtitle,
  showActionButtons = true,
  onCustomizeClick,
  onSearch,
  onFilterClick,
}: HeaderProps = {}) => {
  const {
    pathname,
    isActivityPage,
    sidebarCollapsed,
    toggleSidebarCollapse,
    filterOpen,
    exportOpen,
    addCardOpen,
    setFilterOpen,
    setExportOpen,
    setAddCardOpen,
    toggleFilter,
    toggleExport,
    toggleAddCard,
  } = useHeader();

  const displayTitle = title || "Welcome back, Uzul!";
  const displaySubtitle =
    subtitle || "Control your investment, income, and expenses.";
  return (
    <div
      className={cn(
        "sticky top-0 z-50 shadow-sm",
        bg.sidebar,
        border.default,
        "border-b"
      )}
    >
      {/* Top Navigation */}
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 bg-orange-500 rounded flex items-center justify-center">
            <div className="w-2 h-2 bg-white rounded-full"></div>
          </div>
          <h1 className={cn("text-xl font-semibold", text.primary)}>
            InvestIQ
          </h1>
          <nav className="hidden md:flex items-center gap-1 ml-8">
            <Link
              href="/"
              className={cn(
                "px-4 py-2 rounded-lg text-sm font-medium",
                pathname === "/"
                  ? "bg-black dark:bg-orange-600 text-white"
                  : cn(
                      text.secondary,
                      "hover:bg-gray-100 dark:hover:bg-gray-700"
                    )
              )}
            >
              Dashboard
            </Link>
            <Link
              href="/activity"
              className={cn(
                "px-4 py-2 rounded-lg text-sm font-medium",
                pathname === "/activity"
                  ? "bg-black dark:bg-orange-600 text-white"
                  : cn(
                      text.secondary,
                      "hover:bg-gray-100 dark:hover:bg-gray-700"
                    )
              )}
            >
              Activity
            </Link>
            <Link
              href="/wallets"
              className={cn(
                "px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-1",
                pathname === "/wallets"
                  ? "bg-black dark:bg-orange-600 text-white"
                  : cn(
                      text.secondary,
                      "hover:bg-gray-100 dark:hover:bg-gray-700"
                    )
              )}
            >
              Wallets
            </Link>
            <Link
              href="/reports"
              className={cn(
                "px-4 py-2 rounded-lg text-sm font-medium",
                pathname === "/reports"
                  ? "bg-black dark:bg-orange-600 text-white"
                  : cn(
                      text.secondary,
                      "hover:bg-gray-100 dark:hover:bg-gray-700"
                    )
              )}
            >
              Reports
            </Link>
            <Link
              href="/receipts"
              className={cn(
                "px-4 py-2 rounded-lg text-sm font-medium",
                pathname === "/receipts"
                  ? "bg-black dark:bg-orange-600 text-white"
                  : cn(
                      text.secondary,
                      "hover:bg-gray-100 dark:hover:bg-gray-700"
                    )
              )}
            >
              Receipts
            </Link>
            <Link
              href="/investments"
              className={cn(
                "px-4 py-2 rounded-lg text-sm font-medium",
                pathname === "/investments"
                  ? "bg-black dark:bg-orange-600 text-white"
                  : cn(
                      text.secondary,
                      "hover:bg-gray-100 dark:hover:bg-gray-700"
                    )
              )}
            >
              Investments
            </Link>
            <Link
              href="/notifications"
              className={cn(
                "px-4 py-2 rounded-lg text-sm font-medium",
                pathname === "/notifications"
                  ? "bg-black dark:bg-orange-600 text-white"
                  : cn(
                      text.secondary,
                      "hover:bg-gray-100 dark:hover:bg-gray-700"
                    )
              )}
            >
              Notifications
            </Link>
            <Link
              href="/forecasting"
              className={cn(
                "px-4 py-2 rounded-lg text-sm font-medium",
                pathname === "/forecasting"
                  ? "bg-black dark:bg-orange-600 text-white"
                  : cn(
                      text.secondary,
                      "hover:bg-gray-100 dark:hover:bg-gray-700"
                    )
              )}
            >
              Forecasting
            </Link>
            <Link
              href="/insights"
              className={cn(
                "px-4 py-2 rounded-lg text-sm font-medium",
                pathname === "/insights"
                  ? "bg-black dark:bg-orange-600 text-white"
                  : cn(
                      text.secondary,
                      "hover:bg-gray-100 dark:hover:bg-gray-700"
                    )
              )}
            >
              Insights
            </Link>
            <Link
              href="/integrations"
              className={cn(
                "px-4 py-2 rounded-lg text-sm font-medium",
                pathname === "/integrations"
                  ? "bg-black dark:bg-orange-600 text-white"
                  : cn(
                      text.secondary,
                      "hover:bg-gray-100 dark:hover:bg-gray-700"
                    )
              )}
            >
              Integrations
            </Link>
            <Link
              href="/settings"
              className={cn(
                "px-4 py-2 rounded-lg text-sm font-medium",
                pathname === "/settings"
                  ? "bg-black dark:bg-orange-600 text-white"
                  : cn(
                      text.secondary,
                      "hover:bg-gray-100 dark:hover:bg-gray-700"
                    )
              )}
            >
              Settings
            </Link>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          {/* Theme Toggle */}
          <ThemeToggle />

          {/* Messages */}
          <MessagesDropdown
            trigger={
              <button
                className="relative p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                aria-label="Messages"
              >
                <MessageCircle
                  className={cn(
                    "w-5 h-5",
                    text.secondary,
                    "hover:text-gray-900 dark:hover:text-white"
                  )}
                />
                <span className="absolute top-1 right-1 w-2 h-2 bg-orange-500 rounded-full"></span>
              </button>
            }
          />

          {/* Notifications */}
          <NotificationsDropdown
            trigger={
              <button
                className="relative p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                aria-label="Notifications"
              >
                <Bell
                  className={cn(
                    "w-5 h-5",
                    text.secondary,
                    "hover:text-gray-900 dark:hover:text-white"
                  )}
                />
                <span className="absolute top-1 right-1 w-2 h-2 bg-orange-500 rounded-full"></span>
              </button>
            }
          />

          {/* User Profile */}
          <UserProfileDropdown
            trigger={
              <button
                className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 cursor-pointer hover:ring-2 hover:ring-orange-500 transition-all"
                aria-label="User menu"
              ></button>
            }
          />
        </div>
      </div>

      {/* Welcome Section */}
      <div className="px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-4 flex-1">
          <MobileMenu
            trigger={
              <button
                className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
                aria-label="Open menu"
              >
                <Menu className="w-6 h-6 text-gray-600" />
              </button>
            }
            pathname={pathname}
          />
          <div className="flex-1">
            <h2 className={cn("text-3xl font-bold", text.primary)}>
              {displayTitle}
            </h2>
            <p className={cn("mt-1", text.secondary)}>{displaySubtitle}</p>
          </div>
        </div>
        {showActionButtons && (
          <div className="hidden md:flex items-center gap-3 relative">
            {/* Filter Button */}
            <div className="relative">
              <Button
                variant="outline"
                icon={<Filter className="w-4 h-4" />}
                onClick={toggleFilter}
              >
                Filters
              </Button>
              <FilterDropdown
                isOpen={filterOpen}
                onClose={() => setFilterOpen(false)}
                onApply={(filters) => {
                  console.log("Applied filters:", filters);
                  if (onFilterClick) {
                    onFilterClick();
                  }
                }}
                position="right"
              />
            </div>

            {/* Export Button */}
            <div className="relative">
              <Button
                variant="outline"
                icon={<Download className="w-4 h-4" />}
                onClick={toggleExport}
              >
                Exports
              </Button>
              <ExportDropdown
                isOpen={exportOpen}
                onClose={() => setExportOpen(false)}
                position="right"
              />
            </div>

            {/* Add Card Button (only on dashboard) */}
            {!isActivityPage && (
              <Button
                variant="primary"
                icon={<Plus className="w-4 h-4" />}
                onClick={toggleAddCard}
              >
                Add card
              </Button>
            )}

            {/* Add Card Modal */}
            <AddCardModal
              isOpen={addCardOpen}
              onClose={() => setAddCardOpen(false)}
              onAdd={(cardData: CardData) => {
                console.log("Card added:", cardData);
                // Handle card addition logic here
              }}
            />
            {/* Customize Dashboard Button */}
            {onCustomizeClick && (
              <Button
                variant="outline"
                icon={<Settings className="w-4 h-4" />}
                onClick={onCustomizeClick}
              >
                Customize
              </Button>
            )}
          </div>
        )}
      </div>

      {/* Search Bar for Activity Page */}
      {isActivityPage && onSearch && (
        <div className="px-6 pb-4">
          <div className="relative max-w-md">
            <Search
              className={cn(
                "absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5",
                text.muted
              )}
            />
            <input
              type="text"
              placeholder="Search activities..."
              onChange={(e) => onSearch(e.target.value)}
              className={cn(components.input, "pl-10")}
            />
          </div>
        </div>
      )}

      {/* Sidebar Icons (Left) */}
      {!sidebarCollapsed && (
        <div className="hidden lg:flex flex-col items-center gap-4 fixed left-6 top-1/2 transform -translate-y-1/2 z-10">
          {/* Search */}
          <SidebarSearch>
            <button
              className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center cursor-pointer transition-colors",
                bg.sidebar,
                border.default,
                shadow.md,
                "hover:bg-gray-50 dark:hover:bg-gray-700"
              )}
              aria-label="Search"
            >
              <Search className={cn("w-5 h-5", text.secondary)} />
            </button>
          </SidebarSearch>

          {/* Share */}
          <SidebarShare>
            <button
              className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center cursor-pointer transition-colors",
                bg.sidebar,
                border.default,
                shadow.md,
                "hover:bg-gray-50 dark:hover:bg-gray-700"
              )}
              aria-label="Share"
            >
              <Share2 className={cn("w-5 h-5", text.secondary)} />
            </button>
          </SidebarShare>

          {/* Calendar */}
          <SidebarCalendar>
            <button
              className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center cursor-pointer transition-colors",
                bg.sidebar,
                border.default,
                shadow.md,
                "hover:bg-gray-50 dark:hover:bg-gray-700"
              )}
              aria-label="Calendar"
            >
              <Calendar className={cn("w-5 h-5", text.secondary)} />
            </button>
          </SidebarCalendar>

          {/* Favorites */}
          <SidebarFavorites>
            <button
              className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center cursor-pointer transition-colors",
                bg.sidebar,
                border.default,
                shadow.md,
                "hover:bg-gray-50 dark:hover:bg-gray-700"
              )}
              aria-label="Favorites"
            >
              <Star className={cn("w-5 h-5", text.secondary)} />
            </button>
          </SidebarFavorites>

          {/* Security */}
          <SidebarSecurity>
            <button
              className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center cursor-pointer transition-colors",
                bg.sidebar,
                border.default,
                shadow.md,
                "hover:bg-gray-50 dark:hover:bg-gray-700"
              )}
              aria-label="Security"
            >
              <Shield className={cn("w-5 h-5", text.secondary)} />
            </button>
          </SidebarSecurity>

          {/* Collapse */}
          <div className="mt-4">
            <SidebarCollapse
              isCollapsed={sidebarCollapsed}
              onToggle={toggleSidebarCollapse}
            />
          </div>
        </div>
      )}

      {/* Collapsed Sidebar - Show only collapse button */}
      {sidebarCollapsed && (
        <div className="hidden lg:flex fixed left-6 top-1/2 transform -translate-y-1/2 z-10">
          <SidebarCollapse
            isCollapsed={sidebarCollapsed}
            onToggle={toggleSidebarCollapse}
          />
        </div>
      )}
    </div>
  );
};
