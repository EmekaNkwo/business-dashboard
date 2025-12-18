"use client";

import { Wallet } from "./walletsData";
import {
  getWalletTypeColor,
  getWalletTypeLabel,
  getStatusColor,
  getStatusLabel,
  getWalletGradient,
} from "./walletUtils";
import { Card } from "../../ui/Card";
import { MoreVertical, ArrowUpRight } from "lucide-react";
import { WalletActionsPopover } from "./WalletActionsPopover";
import { WalletTransactionsModal } from "./WalletTransactionsModal";
import { useWalletCard } from "./useWalletCard";

interface WalletCardProps {
  wallet: Wallet;
  onClick?: (wallet: Wallet) => void;
}

export const WalletCard: React.FC<WalletCardProps> = ({ wallet, onClick }) => {
  const isCredit = wallet.type === "credit";

  const {
    transactionsModalOpen,
    handleCardClick,
    handleViewDetails,
    handleEdit,
    handleDelete,
    handleCopy,
    handleSettings,
    closeTransactionsModal,
  } = useWalletCard(wallet, onClick);

  return (
    <>
      <div onClick={handleCardClick}>
        <Card className="hover:shadow-lg dark:hover:shadow-xl transition-all duration-300 cursor-pointer group overflow-hidden relative">
          {/* Gradient Background */}
          <div
            className={`absolute top-0 left-0 right-0 h-2 bg-gradient-to-r ${getWalletGradient(
              wallet.color
            )}`}
          ></div>

          <div className="pt-4">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div
                  className={`
                w-12 h-12 rounded-xl flex items-center justify-center text-2xl
                ${getWalletTypeColor(wallet.type)}
                border-2
                group-hover:scale-110 transition-transform
              `}
                >
                  {wallet.icon || "💳"}
                </div>
                <div>
                  <h4 className="text-base font-semibold text-gray-900 dark:text-white mb-1 group-hover:text-orange-600 dark:group-hover:text-orange-500 transition-colors">
                    {wallet.name}
                  </h4>
                  <span
                    className={`
                  inline-block px-2 py-0.5 rounded text-xs font-medium
                  ${getWalletTypeColor(wallet.type)}
                `}
                  >
                    {getWalletTypeLabel(wallet.type)}
                  </span>
                </div>
              </div>
              <div data-actions-button onClick={(e) => e.stopPropagation()}>
                <WalletActionsPopover
                  trigger={
                    <button className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                      <MoreVertical className="w-5 h-5 text-gray-400" />
                    </button>
                  }
                  wallet={wallet}
                  onViewDetails={handleViewDetails}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  onCopy={handleCopy}
                  onSettings={handleSettings}
                />
              </div>
            </div>

            <div className="mb-4">
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-2xl font-bold text-gray-900 dark:text-white">
                  {isCredit ? "-" : ""}
                  {wallet.balance}
                </span>
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {wallet.currency}
                </span>
              </div>
              {wallet.accountNumber && (
                <p className="text-xs text-gray-500 dark:text-gray-400 font-mono">
                  {wallet.accountNumber}
                </p>
              )}
              {wallet.cardNumber && (
                <p className="text-xs text-gray-500 dark:text-gray-400 font-mono">
                  {wallet.cardNumber} • {wallet.expiryDate}
                </p>
              )}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-gray-100">
              <div className="flex items-center gap-2">
                <span
                  className={`w-2 h-2 rounded-full ${getStatusColor(
                    wallet.status
                  )}`}
                ></span>
                <span className="text-xs text-gray-600 dark:text-gray-400 font-medium">
                  {getStatusLabel(wallet.status)}
                </span>
              </div>
              {wallet.bankName && (
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  {wallet.bankName}
                </span>
              )}
            </div>

            {wallet.transactions !== undefined && (
              <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1 text-xs text-gray-600 dark:text-gray-400">
                    <ArrowUpRight className="w-3 h-3" />
                    <span>{wallet.transactions} transactions</span>
                  </div>
                </div>
                {wallet.lastTransaction && (
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {wallet.lastTransaction}
                  </span>
                )}
              </div>
            )}
          </div>
        </Card>
      </div>

      {/* Transactions Modal */}
      <WalletTransactionsModal
        isOpen={transactionsModalOpen}
        onClose={closeTransactionsModal}
        wallet={wallet}
      />
    </>
  );
};
