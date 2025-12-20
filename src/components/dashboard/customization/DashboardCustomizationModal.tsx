'use client';

import { useState, useEffect } from 'react';
import { BaseModal } from '@/components/ui/BaseModal';
import { Button } from '@/components/ui/Button';
import { useDashboardCustomizationStore } from '@/store/dashboardCustomizationStore';
import { DashboardWidget } from '@/lib/dashboard-customization-service';
import { Settings, Plus, Trash2, Eye, EyeOff, GripVertical } from 'lucide-react';
import { text, cn, bg, border } from '@/lib/theme';

interface DashboardCustomizationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const widgetTypes: Array<{ value: DashboardWidget['widgetType']; label: string }> = [
  { value: 'summary', label: 'Summary Cards' },
  { value: 'transactions', label: 'Recent Transactions' },
  { value: 'wallets', label: 'Wallets Overview' },
  { value: 'investments', label: 'Investments' },
  { value: 'charts', label: 'Charts' },
  { value: 'activity', label: 'Activity Feed' },
  { value: 'reports', label: 'Reports' },
];

const widgetSizes: Array<{ value: DashboardWidget['size']; label: string }> = [
  { value: 'small', label: 'Small' },
  { value: 'medium', label: 'Medium' },
  { value: 'large', label: 'Large' },
  { value: 'full', label: 'Full Width' },
];

export const DashboardCustomizationModal: React.FC<DashboardCustomizationModalProps> = ({
  isOpen,
  onClose,
}) => {
  const {
    widgets,
    loading,
    fetchWidgets,
    createWidget,
    updateWidget,
    deleteWidget,
    reorderWidgets,
  } = useDashboardCustomizationStore();

  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (isOpen) {
      fetchWidgets();
    }
  }, [isOpen, fetchWidgets]);

  const handleAddWidget = async () => {
    const newPosition = widgets.length;
    await createWidget({
      userId: 'default',
      widgetType: 'summary',
      position: newPosition,
      size: 'medium',
      visible: true,
    });
  };

  const handleToggleVisibility = async (id: string, visible: boolean) => {
    await updateWidget(id, { visible });
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to remove this widget?')) {
      await deleteWidget(id);
    }
  };

  const handleDragStart = (index: number) => {
    setDraggedIndex(index);
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === index) return;

    const newWidgets = [...widgets];
    const draggedWidget = newWidgets[draggedIndex];
    newWidgets.splice(draggedIndex, 1);
    newWidgets.splice(index, 0, draggedWidget);

    const widgetIds = newWidgets.map((w) => w.id);
    reorderWidgets('default', widgetIds);
    setDraggedIndex(index);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
  };

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={onClose}
      title="Customize Dashboard"
      maxWidth="2xl"
    >
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className={cn('text-lg font-semibold', text.primary)}>Widgets</h3>
            <p className={cn('text-sm mt-1', text.secondary)}>
              Drag to reorder, toggle visibility, or remove widgets
            </p>
          </div>
          <Button
            variant="primary"
            icon={<Plus className="w-4 h-4" />}
            onClick={handleAddWidget}
          >
            Add Widget
          </Button>
        </div>

        {loading ? (
          <div className="text-center py-8">
            <p className={cn('text-sm', text.secondary)}>Loading widgets...</p>
          </div>
        ) : widgets.length === 0 ? (
          <div className="text-center py-8">
            <p className={cn('text-sm', text.secondary)}>No widgets configured</p>
            <Button
              variant="outline"
              icon={<Plus className="w-4 h-4" />}
              onClick={handleAddWidget}
              className="mt-4"
            >
              Add Your First Widget
            </Button>
          </div>
        ) : (
          <div className="space-y-2">
            {widgets.map((widget, index) => (
              <div
                key={widget.id}
                draggable
                onDragStart={() => handleDragStart(index)}
                onDragOver={(e) => handleDragOver(e, index)}
                onDragEnd={handleDragEnd}
                className={cn(
                  'p-4 rounded-lg border transition-colors cursor-move',
                  border.default,
                  bg.card,
                  'hover:bg-gray-50 dark:hover:bg-gray-800',
                  draggedIndex === index && 'opacity-50'
                )}
              >
                <div className="flex items-center gap-3">
                  <GripVertical className={cn('w-5 h-5', text.muted)} />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={cn('font-medium', text.primary)}>
                        {widgetTypes.find((t) => t.value === widget.widgetType)?.label || widget.widgetType}
                      </span>
                      <span className={cn('text-xs px-2 py-0.5 rounded bg-gray-200 dark:bg-gray-700', text.tertiary)}>
                        {widget.size}
                      </span>
                      {!widget.visible && (
                        <span className={cn('text-xs px-2 py-0.5 rounded bg-gray-200 dark:bg-gray-700', text.tertiary)}>
                          Hidden
                        </span>
                      )}
                    </div>
                    <p className={cn('text-xs', text.tertiary)}>Position: {widget.position + 1}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleToggleVisibility(widget.id, !widget.visible)}
                      className={cn('p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700', text.secondary)}
                      title={widget.visible ? 'Hide widget' : 'Show widget'}
                    >
                      {widget.visible ? (
                        <Eye className="w-4 h-4" />
                      ) : (
                        <EyeOff className="w-4 h-4" />
                      )}
                    </button>
                    <button
                      onClick={() => handleDelete(widget.id)}
                      className="p-2 rounded hover:bg-red-100 dark:hover:bg-red-900/20 text-red-600 dark:text-red-400"
                      title="Delete widget"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="flex items-center justify-end gap-3 pt-4 border-t" style={{ borderColor: 'var(--border)' }}>
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </BaseModal>
  );
};


