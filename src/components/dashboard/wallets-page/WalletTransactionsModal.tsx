"use client";

import { ArrowUpRight, ArrowDownLeft, Search } from "lucide-react";
import { BaseModal } from "../../ui/BaseModal";
import { Wallet } from "./walletsData";
import { Transaction } from "../transactions/transactionsData";
import { getStatusColor, getStatusDot, getStatusBg } from "../transactions/transactionUtils";
import { useState, useMemo, useEffect } from "react";
import { useTransactionStore } from "@/store/transactionStore";

interface WalletTransactionsModalProps {
  isOpen: boolean;
  onClose: () => void;
  wallet: Wallet | null;
}

export const WalletTransactionsModal: React.FC<WalletTransactionsModalProps> = ({
  isOpen,
  onClose,
  wallet,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const { getTransactionsByWalletId, fetchTransactions, loading } = useTransactionStore();

  // Fetch transactions when modal opens and wallet is available
  useEffect(() => {
    if (isOpen && wallet) {
      fetchTransactions(wallet.id);
    }
  }, [isOpen, wallet, fetchTransactions]);

  const transactions = useMemo(() => {
    if (!wallet) return [];
    return getTransactionsByWalletId(wallet.id);
  }, [wallet, getTransactionsByWalletId]);

  const filteredTransactions = useMemo(() => {
    if (!searchQuery.trim()) return transactions;
    const query = searchQuery.toLowerCase();
    return transactions.filter(
      (t) =>
        t.name.toLowerCase().includes(query) ||
        t.id.toLowerCase().includes(query) ||
        t.category?.toLowerCase().includes(query)
    );
  }, [transactions, searchQuery]);

  if (!wallet) return null;

  const isCredit = wallet.type === "credit";

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={onClose}
      title={wallet.name}
      maxWidth="2xl"
      overlayOpacity={30}
    >
      {/* Wallet Header */}
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-200">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl bg-gradient-to-br from-orange-400 to-orange-600">
          {wallet.icon || "💳"}
        </div>
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{wallet.name}</h3>
          <p className="text-sm text-gray-500">
            {wallet.accountNumber || wallet.cardNumber || "No account number"}
          </p>
        </div>
      </div>
      <div className="space-y-4">
        {/* Wallet Summary */}
        <div className="bg-gray-50 rounded-lg p-4 mb-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Current Balance</p>
              <p className="text-2xl font-bold text-gray-900">
                {isCredit ? "-" : ""}
                {wallet.balance} {wallet.currency}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600 mb-1">Total Transactions</p>
              <p className="text-xl font-semibold text-gray-900">
                {transactions.length}
              </p>
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search transactions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm"
          />
        </div>

        {/* Transactions List */}
        <div className="max-h-96 overflow-y-auto">
          {loading ? (
            <div className="text-center py-12">
              <p className="text-gray-500">Loading transactions...</p>
            </div>
          ) : filteredTransactions.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 mb-2">No transactions found</p>
              <p className="text-sm text-gray-400">
                {searchQuery ? "Try a different search term" : "No transactions for this wallet"}
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {filteredTransactions.map((transaction) => {
                const isIncome = transaction.type === "income";
                const amountPrefix = isIncome ? "+" : "-";

                return (
                  <div
                    key={transaction.id}
                    className="flex items-center justify-between p-4 bg-white border border-gray-100 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center gap-3 flex-1">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          isIncome
                            ? "bg-green-100 text-green-600"
                            : "bg-red-100 text-red-600"
                        }`}
                      >
                        {isIncome ? (
                          <ArrowDownLeft className="w-5 h-5" />
                        ) : (
                          <ArrowUpRight className="w-5 h-5" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">
                          {transaction.name}
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          {transaction.category && (
                            <span className="text-xs text-gray-500">
                              {transaction.category}
                            </span>
                          )}
                          <span className="text-xs text-gray-400">•</span>
                          <span className="text-xs text-gray-500 font-mono">
                            {transaction.id}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p
                          className={`text-sm font-semibold ${
                            isIncome ? "text-green-600" : "text-red-600"
                          }`}
                        >
                          {amountPrefix}
                          {transaction.amount} {wallet.currency}
                        </p>
                        <p className="text-xs text-gray-500">{transaction.date}</p>
                      </div>
                      <div
                        className={`px-2 py-1 rounded text-xs font-medium flex items-center gap-1.5 ${getStatusColor(
                          transaction.status
                        )} ${getStatusBg(transaction.status)}`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${getStatusDot(
                            transaction.status
                          )}`}
                        ></span>
                        {transaction.status}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </BaseModal>
  );
};

