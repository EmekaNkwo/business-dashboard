"use client";

import { CreditCard, Building2 } from "lucide-react";
import { useState } from "react";
import { BaseModal } from "../../ui/BaseModal";
import { Input } from "../../ui/Input";

interface AddCardModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (cardData: CardData) => void;
}

export interface CardData {
  type: "credit" | "debit" | "business";
  name: string;
  number: string;
  expiryDate: string;
  cvv: string;
  bankName?: string;
}

export const AddCardModal: React.FC<AddCardModalProps> = ({
  isOpen,
  onClose,
  onAdd,
}) => {
  const [formData, setFormData] = useState<CardData>({
    type: "debit",
    name: "",
    number: "",
    expiryDate: "",
    cvv: "",
    bankName: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd(formData);
    setFormData({
      type: "debit",
      name: "",
      number: "",
      expiryDate: "",
      cvv: "",
      bankName: "",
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

  if (!isOpen) return null;

  const cardTypes = [
    { value: "debit", label: "Debit Card", icon: CreditCard },
    { value: "credit", label: "Credit Card", icon: CreditCard },
    { value: "business", label: "Business Card", icon: Building2 },
  ];

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={onClose}
      title="Add New Card"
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
            form="add-card-form"
            className="flex-1 px-4 py-2 text-sm font-medium text-white bg-orange-500 rounded-lg hover:bg-orange-600 dark:hover:bg-orange-600 transition-colors"
          >
            Add Card
          </button>
        </div>
      }
    >
      <form id="add-card-form" onSubmit={handleSubmit} className="space-y-4">
        {/* Card Type */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Card Type
          </label>
          <div className="grid grid-cols-3 gap-2">
            {cardTypes.map((type) => {
              const Icon = type.icon;
              return (
                <button
                  key={type.value}
                  type="button"
                  onClick={() =>
                    setFormData({
                      ...formData,
                      type: type.value as CardData["type"],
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

        {/* Card Name */}
        <Input
          label="Card Name"
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          placeholder="e.g., Primary Card"
          required
        />

        {/* Card Number */}
        <Input
          label="Card Number"
          type="text"
          value={formData.number}
          onChange={(e) =>
            setFormData({
              ...formData,
              number: formatCardNumber(e.target.value),
            })
          }
          placeholder="1234 5678 9012 3456"
          maxLength={19}
          required
        />

        {/* Expiry Date and CVV */}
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
            required
          />
          <Input
            label="CVV"
            type="text"
            value={formData.cvv}
            onChange={(e) =>
              setFormData({
                ...formData,
                cvv: e.target.value.replace(/\D/g, "").slice(0, 4),
              })
            }
            placeholder="123"
            maxLength={4}
            required
          />
        </div>

        {/* Bank Name (optional) */}
        <Input
          label={
            <>
              Bank Name{" "}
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
      </form>
    </BaseModal>
  );
};
