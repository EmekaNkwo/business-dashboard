'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Download, Upload, Database } from 'lucide-react';
import { ExportImportModal } from '@/components/dashboard/export-import/ExportImportModal';
import { text, cn } from '@/lib/theme';

export const ExportImportSection: React.FC = () => {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <Card className="p-6">
        <div className="flex items-start gap-4">
          <div className={cn('p-3 rounded-lg bg-orange-100 dark:bg-orange-900/30')}>
            <Database className={cn('w-6 h-6 text-orange-600 dark:text-orange-400')} />
          </div>
          <div className="flex-1">
            <h3 className={cn('text-lg font-semibold mb-2', text.primary)}>Data Export & Import</h3>
            <p className={cn('text-sm mb-4', text.secondary)}>
              Export your data for backup or import data from a previous export. Supports JSON and CSV formats.
            </p>
            <div className="flex items-center gap-3">
              <Button
                variant="primary"
                icon={<Download className="w-4 h-4" />}
                onClick={() => setShowModal(true)}
              >
                Export/Import Data
              </Button>
            </div>
          </div>
        </div>
      </Card>
      <ExportImportModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
      />
    </>
  );
};


