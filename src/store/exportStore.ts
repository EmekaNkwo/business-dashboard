import { create } from 'zustand';

interface ExportState {
  exporting: boolean;
  importing: boolean;
  error: string | null;
  lastExportDate: string | null;
  lastImportDate: string | null;

  // Actions
  exportData: (type: string, format: 'json' | 'csv') => Promise<void>;
  importData: (file: File) => Promise<{ success: boolean; errors: string[] }>;
  clearError: () => void;
}

export const useExportStore = create<ExportState>((set) => ({
  exporting: false,
  importing: false,
  error: null,
  lastExportDate: null,
  lastImportDate: null,

  exportData: async (type, format) => {
    set({ exporting: true, error: null });
    try {
      const response = await fetch(`/api/export?type=${type}&format=${format}`);
      if (!response.ok) throw new Error('Failed to export data');

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = response.headers.get('Content-Disposition')?.split('filename=')[1]?.replace(/"/g, '') || `export.${format}`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);

      set({ exporting: false, lastExportDate: new Date().toISOString() });
    } catch (error) {
      set({
        exporting: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      });
    }
  },

  importData: async (file) => {
    set({ importing: true, error: null });
    try {
      const text = await file.text();
      const data = JSON.parse(text);

      const response = await fetch('/api/import', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to import data');
      }

      set({
        importing: false,
        lastImportDate: new Date().toISOString(),
      });

      return {
        success: result.success !== false,
        errors: result.errors || [],
      };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      set({
        importing: false,
        error: errorMessage,
      });
      return {
        success: false,
        errors: [errorMessage],
      };
    }
  },

  clearError: () => {
    set({ error: null });
  },
}));


