"use client";

import { Header } from "../Header";
import { WalletFilters } from "./WalletFilters";
import { WalletList } from "./WalletList";
import { Plus } from "lucide-react";
import { Button } from "../../ui/Button";
import { useWalletsPage } from "./useWalletsPage";
import { AddWalletModal } from "./AddWalletModal";
import { bg, text, components, cn } from "@/lib/theme";

export const WalletsPage = () => {
  const {
    selectedTypes,
    selectedStatuses,
    showFilters,
    filteredWallets,
    totalBalance,
    activeWalletsCount,
    totalWalletsCount,
    addWalletOpen,
    handleSearch,
    handleTypeToggle,
    handleStatusToggle,
    handleClearFilters,
    handleWalletClick,
    handleAddWallet,
    handleWalletAdded,
    setAddWalletOpen,
    toggleFilters,
  } = useWalletsPage();

  return (
    <div className={bg.page}>
      <Header
        title="Wallets"
        subtitle="Manage all your financial accounts and wallets"
        showActionButtons={true}
        onSearch={handleSearch}
        onFilterClick={toggleFilters}
      />

      {showFilters && (
        <WalletFilters
          selectedTypes={selectedTypes}
          selectedStatuses={selectedStatuses}
          onTypeToggle={handleTypeToggle}
          onStatusToggle={handleStatusToggle}
          onClear={handleClearFilters}
        />
      )}

      <main className="mx-14 px-4 sm:px-6 lg:px-8 py-8">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className={cn(components.card, "p-6")}>
            <p className={cn("text-sm mb-2", text.secondary)}>Total Balance</p>
            <p className={cn("text-3xl font-bold", text.primary)}>
              $
              {totalBalance.toLocaleString("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </p>
          </div>
          <div className={cn(components.card, "p-6")}>
            <p className={cn("text-sm mb-2", text.secondary)}>Active Wallets</p>
            <p className={cn("text-3xl font-bold", text.primary)}>
              {activeWalletsCount}
            </p>
          </div>
          <div className={cn(components.card, "p-6")}>
            <p className={cn("text-sm mb-2", text.secondary)}>Total Wallets</p>
            <p className={cn("text-3xl font-bold", text.primary)}>
              {totalWalletsCount}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between mb-6">
          <div>
            <p className={cn("text-sm", text.secondary)}>
              Showing {filteredWallets.length} of {totalWalletsCount} wallets
            </p>
          </div>
          <Button
            variant="primary"
            icon={<Plus className="w-4 h-4" />}
            onClick={handleAddWallet}
          >
            Add Wallet
          </Button>
        </div>

        <WalletList
          wallets={filteredWallets}
          onWalletClick={handleWalletClick}
        />
      </main>

      {/* Add Wallet Modal */}
      <AddWalletModal
        isOpen={addWalletOpen}
        onClose={() => setAddWalletOpen(false)}
        onAdd={handleWalletAdded}
      />
    </div>
  );
};
