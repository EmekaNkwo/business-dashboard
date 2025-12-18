import { useState, useCallback } from "react";
import { Wallet } from "./walletsData";
import { useWalletStore } from "@/store/walletStore";

export const useWalletCard = (wallet: Wallet, onClick?: (wallet: Wallet) => void) => {
  const [transactionsModalOpen, setTransactionsModalOpen] = useState(false);
  const { deleteWallet } = useWalletStore();

  const handleCardClick = useCallback(
    (e: React.MouseEvent) => {
      // Don't open modal if clicking on the actions button
      if ((e.target as HTMLElement).closest("[data-actions-button]")) {
        return;
      }
      setTransactionsModalOpen(true);
      onClick?.(wallet);
    },
    [wallet, onClick]
  );

  const handleViewDetails = useCallback(() => {
    setTransactionsModalOpen(true);
  }, []);

  const handleEdit = useCallback(
    (wallet: Wallet) => {
      console.log("Edit wallet:", wallet);
      // Implement edit functionality (can add edit modal later)
    },
    []
  );

  const handleDelete = useCallback(
    async (wallet: Wallet) => {
      if (confirm(`Are you sure you want to delete ${wallet.name}?`)) {
        try {
          await deleteWallet(wallet.id);
        } catch (error) {
          console.error("Error deleting wallet:", error);
          alert("Failed to delete wallet. Please try again.");
        }
      }
    },
    [deleteWallet]
  );

  const handleCopy = useCallback(
    (wallet: Wallet) => {
      const walletInfo = `${wallet.name} - ${wallet.accountNumber || wallet.cardNumber || "N/A"}`;
      navigator.clipboard.writeText(walletInfo);
      console.log("Copied wallet info:", wallet);
    },
    []
  );

  const handleSettings = useCallback(
    (wallet: Wallet) => {
      console.log("Wallet settings:", wallet);
      // Implement settings functionality
    },
    []
  );

  const closeTransactionsModal = useCallback(() => {
    setTransactionsModalOpen(false);
  }, []);

  return {
    transactionsModalOpen,
    handleCardClick,
    handleViewDetails,
    handleEdit,
    handleDelete,
    handleCopy,
    handleSettings,
    closeTransactionsModal,
  };
};

