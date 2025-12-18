'use client';

import { Download, FileText, FileSpreadsheet, FileJson } from 'lucide-react';
import { BaseDropdown } from '../../ui/BaseDropdown';
import { DropdownMenuItem } from '../../ui/DropdownMenuItem';

interface ExportDropdownProps {
  isOpen: boolean;
  onClose: () => void;
  position?: 'left' | 'right';
}

export const ExportDropdown: React.FC<ExportDropdownProps> = ({
  isOpen,
  onClose,
  position = 'right',
}) => {
  const exportOptions = [
    {
      icon: FileSpreadsheet,
      label: 'Export as CSV',
      format: 'csv',
      description: 'Comma-separated values',
    },
    {
      icon: FileText,
      label: 'Export as PDF',
      format: 'pdf',
      description: 'Portable Document Format',
    },
    {
      icon: FileJson,
      label: 'Export as JSON',
      format: 'json',
      description: 'JavaScript Object Notation',
    },
  ];

  const handleExport = (format: string) => {
    console.log(`Exporting as ${format.toUpperCase()}`);
    // Implement actual export logic here
    // This could trigger a download, API call, etc.
    onClose();
  };

  return (
    <BaseDropdown
      isOpen={isOpen}
      onClose={onClose}
      title="Export Data"
      icon={Download}
      width="md"
      position={position}
    >
      <div className="py-2">
        {exportOptions.map((option) => (
          <DropdownMenuItem
            key={option.format}
            icon={option.icon}
            label={option.label}
            description={option.description}
            onClick={() => handleExport(option.format)}
          />
        ))}
      </div>
    </BaseDropdown>
  );
};

