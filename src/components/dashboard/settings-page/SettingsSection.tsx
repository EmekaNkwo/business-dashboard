'use client';

import { Card } from '../../ui/Card';
import { SettingItem } from './SettingItem';
import { SettingsSection as SettingsSectionType } from './settingsData';

interface SettingsSectionProps {
  section: SettingsSectionType;
  onSettingChange?: (sectionId: string, settingId: string, value: boolean | string) => void;
}

export const SettingsSection: React.FC<SettingsSectionProps> = ({
  section,
  onSettingChange,
}) => {
  return (
    <Card>
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">{section.title}</h3>
        {section.description && (
          <p className="text-sm text-gray-600 dark:text-gray-400">{section.description}</p>
        )}
      </div>

      <div className="space-y-1">
        {section.items.map((item) => (
          <SettingItem
            key={item.id}
            setting={item}
            onChange={(id, value) => onSettingChange?.(section.id, id, value)}
          />
        ))}
      </div>
    </Card>
  );
};

