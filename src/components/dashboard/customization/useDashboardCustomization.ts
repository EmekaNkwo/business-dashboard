import { useEffect } from 'react';
import { useDashboardCustomizationStore } from '@/store/dashboardCustomizationStore';

export const useDashboardCustomization = () => {
  const {
    widgets,
    defaultLayout,
    fetchWidgets,
    fetchDefaultLayout,
  } = useDashboardCustomizationStore();

  useEffect(() => {
    fetchWidgets();
    fetchDefaultLayout();
  }, [fetchWidgets, fetchDefaultLayout]);

  const visibleWidgets = widgets
    .filter((w) => w.visible)
    .sort((a, b) => a.position - b.position);

  return {
    widgets: visibleWidgets,
    allWidgets: widgets,
    defaultLayout,
  };
};


