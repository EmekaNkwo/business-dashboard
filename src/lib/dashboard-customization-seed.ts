import { dashboardCustomizationService } from './dashboard-customization-service';

export function seedDashboardCustomization() {
  const defaultWidgets = [
    {
      userId: 'default',
      widgetType: 'summary' as const,
      position: 0,
      size: 'full' as const,
      visible: true,
    },
    {
      userId: 'default',
      widgetType: 'transactions' as const,
      position: 1,
      size: 'medium' as const,
      visible: true,
    },
    {
      userId: 'default',
      widgetType: 'activity' as const,
      position: 2,
      size: 'medium' as const,
      visible: true,
    },
  ];

  defaultWidgets.forEach((widget) => {
    try {
      dashboardCustomizationService.createWidget(widget);
    } catch (error) {
      console.error('Error seeding widget:', error);
    }
  });

  // Create default layout
  try {
    dashboardCustomizationService.createLayout({
      userId: 'default',
      name: 'Default Layout',
      isDefault: true,
      layout: {
        columns: 3,
        widgets: defaultWidgets.map((w) => ({
          type: w.widgetType,
          position: w.position,
          size: w.size,
        })),
      },
    });
  } catch (error) {
    console.error('Error seeding layout:', error);
  }

  console.log(`Seeded ${defaultWidgets.length} dashboard widgets and default layout`);
}


