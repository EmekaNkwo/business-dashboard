'use client';

import { WalletCard } from './WalletCard';
import { Wallet } from './walletsData';

interface WalletListProps {
  wallets: Wallet[];
  onWalletClick?: (wallet: Wallet) => void;
}

export const WalletList: React.FC<WalletListProps> = ({
  wallets,
  onWalletClick,
}) => {
  if (wallets.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 mb-2">No wallets found</p>
        <p className="text-sm text-gray-400">Try adjusting your filters</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {wallets.map((wallet) => (
        <WalletCard
          key={wallet.id}
          wallet={wallet}
          onClick={onWalletClick}
        />
      ))}
    </div>
  );
};

