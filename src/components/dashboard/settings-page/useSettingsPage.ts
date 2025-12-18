import { useState, useCallback } from 'react';
import { settingsSections, SettingsSection as SettingsSectionType } from './settingsData';

export const useSettingsPage = () => {
  const [sections, setSections] = useState<SettingsSectionType[]>(settingsSections);

  const handleSettingChange = useCallback(
    (sectionId: string, settingId: string, value: boolean | string) => {
      setSections((prev) =>
        prev.map((section) => {
          if (section.id === sectionId) {
            return {
              ...section,
              items: section.items.map((item) =>
                item.id === settingId ? { ...item, value } : item
              ),
            };
          }
          return section;
        })
      );
      console.log('Setting changed:', { sectionId, settingId, value });
    },
    []
  );

  return {
    sections,
    handleSettingChange,
  };
};

