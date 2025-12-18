"use client";

import {
  Wallet,
  CreditCard,
  Building2,
  PiggyBank,
  TrendingUp,
  Coins,
} from "lucide-react";
import { useState } from "react";
import { BaseModal } from "../../ui/BaseModal";
import { Input } from "../../ui/Input";
import { WalletType, WalletStatus } from "./walletsData";

interface AddWalletModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (walletData: WalletFormData) => void;
}

export interface WalletFormData {
  name: string;
  type: WalletType;
  status: WalletStatus;
  balance: string;
  currency: string;
  accountNumber?: string;
  bankName?: string;
  cardNumber?: string;
  expiryDate?: string;
  holderName?: string;
}

export const AddWalletModal: React.FC<AddWalletModalProps> = ({
  isOpen,
  onClose,
  onAdd,
}) => {
  const [formData, setFormData] = useState<WalletFormData>({
    name: "",
    type: "checking",
    status: "active",
    balance: "0.00",
    currency: "USD",
    accountNumber: "",
    bankName: "",
    cardNumber: "",
    expiryDate: "",
    holderName: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd(formData);
    // Reset form
    setFormData({
      name: "",
      type: "checking",
      status: "active",
      balance: "0.00",
      currency: "USD",
      accountNumber: "",
      bankName: "",
      cardNumber: "",
      expiryDate: "",
      holderName: "",
    });
    onClose();
  };

  const formatCardNumber = (value: string) => {
    const cleaned = value.replace(/\s/g, "");
    const formatted = cleaned.match(/.{1,4}/g)?.join(" ") || cleaned;
    return formatted.slice(0, 19); // Max 16 digits + 3 spaces
  };

  const formatExpiryDate = (value: string) => {
    const cleaned = value.replace(/\D/g, "");
    if (cleaned.length >= 2) {
      return `${cleaned.slice(0, 2)}/${cleaned.slice(2, 4)}`;
    }
    return cleaned;
  };

  const formatBalance = (value: string) => {
    // Remove all non-numeric characters except decimal point
    const cleaned = value.replace(/[^\d.]/g, "");
    // Ensure only one decimal point
    const parts = cleaned.split(".");
    if (parts.length > 2) {
      return parts[0] + "." + parts.slice(1).join("");
    }
    return cleaned;
  };

  const walletTypes = [
    { value: "checking", label: "Checking", icon: Wallet },
    { value: "savings", label: "Savings", icon: PiggyBank },
    { value: "credit", label: "Credit Card", icon: CreditCard },
    { value: "investment", label: "Investment", icon: TrendingUp },
    { value: "crypto", label: "Crypto", icon: Coins },
    { value: "business", label: "Business", icon: Building2 },
  ];

  const currencies = [
    { value: "USD", label: "USD ($)" },
    { value: "EUR", label: "EUR (€)" },
    { value: "GBP", label: "GBP (£)" },
    { value: "BTC", label: "BTC (₿)" },
    { value: "ETH", label: "ETH" },
  ];

  const statuses: WalletStatus[] = ["active", "inactive", "frozen", "closed"];

  const showCardFields = formData.type === "credit";
  const showAccountFields =
    formData.type !== "credit" && formData.type !== "crypto";

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={onClose}
      title="Add New Wallet"
      maxWidth="md"
      overlayOpacity={30}
      footer={
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            form="add-wallet-form"
            className="flex-1 px-4 py-2 text-sm font-medium text-white bg-orange-500 rounded-lg hover:bg-orange-600 dark:hover:bg-orange-600 transition-colors"
          >
            Add Wallet
          </button>
        </div>
      }
    >
      <form id="add-wallet-form" onSubmit={handleSubmit} className="space-y-4">
        {/* Wallet Name */}
        <Input
          label="Wallet Name"
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          placeholder="e.g., Primary Checking"
          required
        />

        {/* Wallet Type */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Wallet Type
          </label>
          <div className="grid grid-cols-3 gap-2">
            {walletTypes.map((type) => {
              const Icon = type.icon;
              return (
                <button
                  key={type.value}
                  type="button"
                  onClick={() =>
                    setFormData({
                      ...formData,
                      type: type.value as WalletType,
                    })
                  }
                  className={`p-3 border-2 rounded-lg transition-colors ${
                    formData.type === type.value
                      ? "border-orange-500 dark:border-orange-500 bg-orange-50 dark:bg-orange-900/30"
                      : "border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 bg-white dark:bg-gray-700"
                  }`}
                >
                  <Icon
                    className={`w-5 h-5 mx-auto mb-1 ${
                      formData.type === type.value
                        ? "text-gray-600 dark:text-gray-300"
                        : "text-gray-600 dark:text-gray-400"
                    }`}
                  />
                  <p
                    className={`text-xs font-medium ${
                      formData.type === type.value
                        ? "text-gray-700 dark:text-gray-200"
                        : "text-gray-700 dark:text-gray-300"
                    }`}
                  >
                    {type.label}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Status */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Status
          </label>
          <div className="grid grid-cols-4 gap-2">
            {statuses.map((status) => (
              <button
                key={status}
                type="button"
                onClick={() =>
                  setFormData({ ...formData, status: status as WalletStatus })
                }
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors capitalize ${
                  formData.status === status
                    ? "bg-orange-500 text-white"
                    : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        {/* Balance and Currency */}
        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Initial Balance"
            type="text"
            value={formData.balance}
            onChange={(e) =>
              setFormData({
                ...formData,
                balance: formatBalance(e.target.value),
              })
            }
            placeholder="0.00"
            required
          />
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Currency
            </label>
            <select
              value={formData.currency}
              onChange={(e) =>
                setFormData({ ...formData, currency: e.target.value })
              }
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              required
            >
              {currencies.map((currency) => (
                <option key={currency.value} value={currency.value}>
                  {currency.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Holder Name */}
        <Input
          label="Account Holder Name"
          type="text"
          value={formData.holderName}
          onChange={(e) =>
            setFormData({ ...formData, holderName: e.target.value })
          }
          placeholder="e.g., John Doe"
        />

        {/* Bank Name */}
        <Input
          label={
            <>
              Bank/Institution Name{" "}
              <span className="text-gray-400 dark:text-gray-500">
                (optional)
              </span>
            </>
          }
          type="text"
          value={formData.bankName}
          onChange={(e) =>
            setFormData({ ...formData, bankName: e.target.value })
          }
          placeholder="e.g., Chase Bank"
        />

        {/* Card Fields (for credit cards) */}
        {showCardFields && (
          <>
            <Input
              label="Card Number"
              type="text"
              value={formData.cardNumber}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  cardNumber: formatCardNumber(e.target.value),
                })
              }
              placeholder="1234 5678 9012 3456"
              maxLength={19}
            />
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Expiry Date"
                type="text"
                value={formData.expiryDate}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    expiryDate: formatExpiryDate(e.target.value),
                  })
                }
                placeholder="MM/YY"
                maxLength={5}
              />
            </div>
          </>
        )}

        {/* Account Number (for non-credit, non-crypto wallets) */}
        {showAccountFields && (
          <Input
            label={
              <>
                Account Number{" "}
                <span className="text-gray-400 dark:text-gray-500">
                  (optional)
                </span>
              </>
            }
            type="text"
            value={formData.accountNumber}
            onChange={(e) =>
              setFormData({ ...formData, accountNumber: e.target.value })
            }
            placeholder="e.g., ****1234"
          />
        )}
      </form>
    </BaseModal>
  );
};
