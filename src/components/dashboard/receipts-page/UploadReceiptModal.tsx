'use client';

import { useState, useRef } from 'react';
import { BaseModal } from '@/components/ui/BaseModal';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Upload, X } from 'lucide-react';
import { Receipt } from '@/lib/receipts-service';
import { text, cn } from '@/lib/theme';

interface UploadReceiptModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpload: (file: File, metadata?: Partial<Receipt>) => Promise<void>;
  transactionId?: string;
}

export const UploadReceiptModal: React.FC<UploadReceiptModalProps> = ({
  isOpen,
  onClose,
  onUpload,
  transactionId,
}) => {
  const [file, setFile] = useState<File | null>(null);
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [merchant, setMerchant] = useState('');
  const [category, setCategory] = useState('');
  const [tags, setTags] = useState('');
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      // Auto-fill merchant from filename if possible
      if (!merchant) {
        const nameWithoutExt = selectedFile.name.replace(/\.[^/.]+$/, '');
        setMerchant(nameWithoutExt);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;

    setUploading(true);
    try {
      await onUpload(file, {
        transactionId,
        description: description || undefined,
        amount: amount || undefined,
        merchant: merchant || undefined,
        category: category || undefined,
        tags: tags ? tags.split(',').map((t) => t.trim()).filter(Boolean) : undefined,
      });
      handleClose();
    } catch (error) {
      console.error('Upload error:', error);
    } finally {
      setUploading(false);
    }
  };

  const handleClose = () => {
    setFile(null);
    setDescription('');
    setAmount('');
    setMerchant('');
    setCategory('');
    setTags('');
    onClose();
  };

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={handleClose}
      title="Upload Receipt"
      maxWidth="md"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* File Upload */}
        <div>
          <label className={cn('block text-sm font-medium mb-2', text.label)}>
            Receipt File
          </label>
          <div
            className={cn(
              'border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors',
              'border-gray-300 dark:border-gray-600',
              'hover:border-orange-500 dark:hover:border-orange-500',
              'hover:bg-gray-50 dark:hover:bg-gray-800'
            )}
            onClick={() => fileInputRef.current?.click()}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*,.pdf"
              onChange={handleFileSelect}
              className="hidden"
            />
            {file ? (
              <div>
                <p className={cn('font-medium', text.primary)}>{file.name}</p>
                <p className={cn('text-xs mt-1', text.tertiary)}>
                  {(file.size / 1024).toFixed(2)} KB
                </p>
              </div>
            ) : (
              <div>
                <Upload className={cn('w-8 h-8 mx-auto mb-2', text.secondary)} />
                <p className={cn('text-sm', text.secondary)}>
                  Click to select or drag and drop
                </p>
                <p className={cn('text-xs mt-1', text.tertiary)}>
                  PNG, JPG, PDF up to 10MB
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Metadata Fields */}
        <Input
          label="Merchant"
          value={merchant}
          onChange={(e) => setMerchant(e.target.value)}
          placeholder="Store or business name"
        />

        <Input
          label="Amount"
          type="text"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="$0.00"
        />

        <Input
          label="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          placeholder="e.g., Food, Travel, Office"
        />

        <Input
          label="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Optional description"
        />

        <Input
          label="Tags (comma-separated)"
          value={tags}
          onChange={(e) => setTags(e.target.value)}
          placeholder="tag1, tag2, tag3"
        />

        {/* Actions */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t" style={{ borderColor: 'var(--border)' }}>
          <Button variant="outline" type="button" onClick={handleClose}>
            Cancel
          </Button>
          <Button variant="primary" type="submit" disabled={!file || uploading}>
            {uploading ? 'Uploading...' : 'Upload Receipt'}
          </Button>
        </div>
      </form>
    </BaseModal>
  );
};


