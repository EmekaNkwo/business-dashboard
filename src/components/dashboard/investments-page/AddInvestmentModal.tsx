'use client';

import { useState } from 'react';
import { BaseModal } from '@/components/ui/BaseModal';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Investment } from '@/lib/investments-service';
import { useWalletStore } from '@/store/walletStore';
import { text, cn } from '@/lib/theme';

interface AddInvestmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (investment: Omit<Investment, 'id' | 'createdAt' | 'updatedAt' | 'totalValue' | 'totalCost' | 'gainLoss' | 'gainLossPercent'>) => Promise<void>;
}

const investmentTypes: Investment['type'][] = ['stock', 'crypto', 'bond', 'mutual_fund', 'etf', 'other'];

export const AddInvestmentModal: React.FC<AddInvestmentModalProps> = ({
  isOpen,
  onClose,
  onAdd,
}) => {
  const { wallets } = useWalletStore();
  const [name, setName] = useState('');
  const [symbol, setSymbol] = useState('');
  const [type, setType] = useState<Investment['type']>('stock');
  const [quantity, setQuantity] = useState('');
  const [purchasePrice, setPurchasePrice] = useState('');
  const [currentPrice, setCurrentPrice] = useState('');
  const [purchaseDate, setPurchaseDate] = useState(new Date().toISOString().split('T')[0]);
  const [walletId, setWalletId] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !quantity || !purchasePrice || !purchaseDate) return;

    setSubmitting(true);
    try {
      await onAdd({
        name,
        symbol: symbol || undefined,
        type,
        quantity: parseFloat(quantity),
        purchasePrice: parseFloat(purchasePrice),
        currentPrice: currentPrice ? parseFloat(currentPrice) : undefined,
        purchaseDate,
        walletId: walletId || undefined,
        notes: notes || undefined,
      });
      handleClose();
    } catch (error) {
      console.error('Error adding investment:', error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleClose = () => {
    setName('');
    setSymbol('');
    setType('stock');
    setQuantity('');
    setPurchasePrice('');
    setCurrentPrice('');
    setPurchaseDate(new Date().toISOString().split('T')[0]);
    setWalletId('');
    setNotes('');
    onClose();
  };

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={handleClose}
      title="Add Investment"
      maxWidth="md"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Investment Name *"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g., Apple Inc."
          required
        />

        <Input
          label="Symbol"
          value={symbol}
          onChange={(e) => setSymbol(e.target.value)}
          placeholder="e.g., AAPL"
        />

        <div>
          <label className={cn('block text-sm font-medium mb-2', text.label)}>
            Type *
          </label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value as Investment['type'])}
            className={cn('w-full px-3 py-2 border rounded-lg', 'bg-white dark:bg-gray-700', 'border-gray-300 dark:border-gray-600', text.primary)}
            required
          >
            {investmentTypes.map((t) => (
              <option key={t} value={t}>
                {t.replace('_', ' ').replace(/\b\w/g, (l) => l.toUpperCase())}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Quantity *"
            type="number"
            step="0.0001"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            placeholder="0.00"
            required
          />

          <Input
            label="Purchase Price *"
            type="number"
            step="0.01"
            value={purchasePrice}
            onChange={(e) => setPurchasePrice(e.target.value)}
            placeholder="$0.00"
            required
          />
        </div>

        <Input
          label="Current Price"
          type="number"
          step="0.01"
          value={currentPrice}
          onChange={(e) => setCurrentPrice(e.target.value)}
          placeholder="Leave empty to use purchase price"
        />

        <Input
          label="Purchase Date *"
          type="date"
          value={purchaseDate}
          onChange={(e) => setPurchaseDate(e.target.value)}
          required
        />

        <div>
          <label className={cn('block text-sm font-medium mb-2', text.label)}>
            Wallet (Optional)
          </label>
          <select
            value={walletId}
            onChange={(e) => setWalletId(e.target.value)}
            className={cn('w-full px-3 py-2 border rounded-lg', 'bg-white dark:bg-gray-700', 'border-gray-300 dark:border-gray-600', text.primary)}
          >
            <option value="">None</option>
            {wallets.map((wallet) => (
              <option key={wallet.id} value={wallet.id}>
                {wallet.name}
              </option>
            ))}
          </select>
        </div>

        <Input
          label="Notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Additional notes..."
        />

        <div className="flex items-center justify-end gap-3 pt-4 border-t" style={{ borderColor: 'var(--border)' }}>
          <Button variant="outline" type="button" onClick={handleClose}>
            Cancel
          </Button>
          <Button variant="primary" type="submit" disabled={submitting || !name || !quantity || !purchasePrice}>
            {submitting ? 'Adding...' : 'Add Investment'}
          </Button>
        </div>
      </form>
    </BaseModal>
  );
};


