'use client';

import { useState } from 'react';
import { Download, FileText, Filter } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { ExportImportModal } from '@/components/dashboard/export-import/ExportImportModal';
import { text, cn } from '@/lib/theme';

interface ReportsHeaderProps {
  onExport?: () => void;
  onFilterClick?: () => void;
  showFilters?: boolean;
}

export const ReportsHeader: React.FC<ReportsHeaderProps> = ({
  onExport,
  onFilterClick,
  showFilters = false,
}) => {
  const [showExportImport, setShowExportImport] = useState(false);

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className={cn('text-3xl font-bold', text.primary)}>Reports & Analytics</h1>
          <p className={cn('text-sm mt-1', text.secondary)}>
            Generate detailed financial reports and insights
          </p>
        </div>
        <div className="flex items-center gap-3">
          {onFilterClick && (
            <Button
              variant="outline"
              icon={<Filter className="w-4 h-4" />}
              onClick={onFilterClick}
            >
              Filters
            </Button>
          )}
          <Button
            variant="outline"
            icon={<Download className="w-4 h-4" />}
            onClick={() => setShowExportImport(true)}
          >
            Export/Import
          </Button>
          <Button
            variant="primary"
            icon={<FileText className="w-4 h-4" />}
          >
            New Report
          </Button>
        </div>
      </div>
      <ExportImportModal
        isOpen={showExportImport}
        onClose={() => setShowExportImport(false)}
      />
    </>
  );
};

