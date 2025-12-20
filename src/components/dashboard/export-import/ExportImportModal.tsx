'use client';

import { useState } from 'react';
import { BaseModal } from '@/components/ui/BaseModal';
import { Button } from '@/components/ui/Button';
import { Download, Upload, FileJson, FileSpreadsheet, AlertCircle, CheckCircle } from 'lucide-react';
import { useExportStore } from '@/store/exportStore';
import { text, cn } from '@/lib/theme';

interface ExportImportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const exportTypes = [
  { value: 'all', label: 'All Data' },
  { value: 'wallets', label: 'Wallets' },
  { value: 'transactions', label: 'Transactions' },
  { value: 'activities', label: 'Activities' },
  { value: 'receipts', label: 'Receipts' },
  { value: 'investments', label: 'Investments' },
  { value: 'tags', label: 'Tags' },
  { value: 'reports', label: 'Saved Reports' },
];

export const ExportImportModal: React.FC<ExportImportModalProps> = ({
  isOpen,
  onClose,
}) => {
  const { exporting, importing, error, exportData, importData, clearError } = useExportStore();
  const [activeTab, setActiveTab] = useState<'export' | 'import'>('export');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedFormat, setSelectedFormat] = useState<'json' | 'csv'>('json');
  const [importFile, setImportFile] = useState<File | null>(null);
  const [importResult, setImportResult] = useState<{ success: boolean; errors: string[] } | null>(null);

  const handleExport = async () => {
    clearError();
    setImportResult(null);
    await exportData(selectedType, selectedFormat);
  };

  const handleImport = async () => {
    if (!importFile) return;

    clearError();
    setImportResult(null);
    const result = await importData(importFile);
    setImportResult(result);

    if (result.success) {
      setTimeout(() => {
        onClose();
        window.location.reload(); // Reload to show imported data
      }, 2000);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.type === 'application/json' || file.name.endsWith('.json')) {
        setImportFile(file);
        setImportResult(null);
      } else {
        alert('Please select a JSON file');
      }
    }
  };

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={onClose}
      title="Export & Import Data"
      maxWidth="lg"
    >
      <div className="space-y-6">
        {/* Tabs */}
        <div className="flex border-b" style={{ borderColor: 'var(--border)' }}>
          <button
            onClick={() => {
              setActiveTab('export');
              clearError();
              setImportResult(null);
            }}
            className={cn(
              'px-4 py-2 font-medium text-sm transition-colors',
              activeTab === 'export'
                ? 'border-b-2 border-orange-500 text-orange-600 dark:text-orange-400'
                : cn(text.secondary, 'hover:text-gray-900 dark:hover:text-white')
            )}
          >
            <Download className="w-4 h-4 inline mr-2" />
            Export
          </button>
          <button
            onClick={() => {
              setActiveTab('import');
              clearError();
              setImportResult(null);
            }}
            className={cn(
              'px-4 py-2 font-medium text-sm transition-colors',
              activeTab === 'import'
                ? 'border-b-2 border-orange-500 text-orange-600 dark:text-orange-400'
                : cn(text.secondary, 'hover:text-gray-900 dark:hover:text-white')
            )}
          >
            <Upload className="w-4 h-4 inline mr-2" />
            Import
          </button>
        </div>

        {/* Export Tab */}
        {activeTab === 'export' && (
          <div className="space-y-4">
            <div>
              <label className={cn('block text-sm font-medium mb-2', text.label)}>
                Export Type
              </label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className={cn(
                  'w-full px-3 py-2 border rounded-lg',
                  'bg-white dark:bg-gray-700',
                  'border-gray-300 dark:border-gray-600',
                  text.primary
                )}
              >
                {exportTypes.map((type) => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className={cn('block text-sm font-medium mb-2', text.label)}>
                Format
              </label>
              <div className="flex gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    value="json"
                    checked={selectedFormat === 'json'}
                    onChange={() => setSelectedFormat('json')}
                    className="text-orange-500"
                  />
                  <FileJson className="w-5 h-5" />
                  <span className={cn('text-sm', text.secondary)}>JSON</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    value="csv"
                    checked={selectedFormat === 'csv'}
                    onChange={() => setSelectedFormat('csv')}
                    className="text-orange-500"
                  />
                  <FileSpreadsheet className="w-5 h-5" />
                  <span className={cn('text-sm', text.secondary)}>CSV</span>
                </label>
              </div>
            </div>

            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
              <p className={cn('text-sm', text.secondary)}>
                <strong>Note:</strong> Exporting all data will include wallets, transactions, activities, receipts, investments, tags, and saved reports.
              </p>
            </div>

            <Button
              variant="primary"
              icon={<Download className="w-4 h-4" />}
              onClick={handleExport}
              disabled={exporting}
              className="w-full"
            >
              {exporting ? 'Exporting...' : 'Export Data'}
            </Button>
          </div>
        )}

        {/* Import Tab */}
        {activeTab === 'import' && (
          <div className="space-y-4">
            <div>
              <label className={cn('block text-sm font-medium mb-2', text.label)}>
                Select JSON File
              </label>
              <div
                className={cn(
                  'border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors',
                  'border-gray-300 dark:border-gray-600',
                  'hover:border-orange-500 dark:hover:border-orange-500',
                  'hover:bg-gray-50 dark:hover:bg-gray-800'
                )}
                onClick={() => document.getElementById('import-file')?.click()}
              >
                <input
                  id="import-file"
                  type="file"
                  accept=".json,application/json"
                  onChange={handleFileSelect}
                  className="hidden"
                />
                <Upload className={cn('w-8 h-8 mx-auto mb-2', text.secondary)} />
                {importFile ? (
                  <div>
                    <p className={cn('font-medium', text.primary)}>{importFile.name}</p>
                    <p className={cn('text-xs mt-1', text.tertiary)}>
                      {(importFile.size / 1024).toFixed(2)} KB
                    </p>
                  </div>
                ) : (
                  <div>
                    <p className={cn('text-sm', text.secondary)}>Click to select a JSON file</p>
                    <p className={cn('text-xs mt-1', text.tertiary)}>Only JSON format is supported</p>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
              <div className="flex items-start gap-2">
                <AlertCircle className={cn('w-5 h-5 text-yellow-600 dark:text-yellow-400 flex-shrink-0 mt-0.5')} />
                <div>
                  <p className={cn('text-sm font-medium mb-1', text.primary)}>Warning</p>
                  <p className={cn('text-sm', text.secondary)}>
                    Importing data will add to your existing data. Duplicate entries may be created if IDs match.
                    The page will reload after a successful import.
                  </p>
                </div>
              </div>
            </div>

            {importResult && (
              <div
                className={cn(
                  'rounded-lg p-4',
                  importResult.success
                    ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800'
                    : 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800'
                )}
              >
                <div className="flex items-start gap-2">
                  {importResult.success ? (
                    <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
                  )}
                  <div className="flex-1">
                    <p
                      className={cn(
                        'text-sm font-medium mb-1',
                        importResult.success ? 'text-green-800 dark:text-green-300' : 'text-red-800 dark:text-red-300'
                      )}
                    >
                      {importResult.success ? 'Import Successful' : 'Import Completed with Errors'}
                    </p>
                    {importResult.errors.length > 0 && (
                      <ul className={cn('text-sm list-disc list-inside space-y-1', text.secondary)}>
                        {importResult.errors.map((error, index) => (
                          <li key={index}>{error}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </div>
            )}

            <Button
              variant="primary"
              icon={<Upload className="w-4 h-4" />}
              onClick={handleImport}
              disabled={!importFile || importing}
              className="w-full"
            >
              {importing ? 'Importing...' : 'Import Data'}
            </Button>
          </div>
        )}

        {/* Error Display */}
        {error && (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
            <div className="flex items-start gap-2">
              <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className={cn('text-sm font-medium mb-1', 'text-red-800 dark:text-red-300')}>Error</p>
                <p className={cn('text-sm', text.secondary)}>{error}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </BaseModal>
  );
};


