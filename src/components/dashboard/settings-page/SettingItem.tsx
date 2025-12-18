'use client';

import { SettingItem as SettingItemType } from './settingsData';
import { ChevronRight, ExternalLink } from 'lucide-react';
import { Button } from '../../ui/Button';

interface SettingItemProps {
  setting: SettingItemType;
  onChange?: (id: string, value: boolean | string) => void;
}

export const SettingItem: React.FC<SettingItemProps> = ({
  setting,
  onChange,
}) => {
  const handleToggle = () => {
    if (setting.type === 'toggle' && setting.value !== undefined) {
      onChange?.(setting.id, !setting.value);
    }
  };

  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onChange?.(setting.id, e.target.value);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange?.(setting.id, e.target.value);
  };

  return (
    <div className="flex items-center justify-between py-4 border-b border-gray-100 dark:border-gray-700 last:border-0 group hover:bg-gray-50 dark:hover:bg-gray-700/50 px-2 -mx-2 rounded transition-colors">
      <div className="flex items-start gap-4 flex-1">
        {setting.icon && (
          <div className="text-2xl flex-shrink-0">{setting.icon}</div>
        )}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h4 className="text-sm font-semibold text-gray-900 dark:text-white">{setting.label}</h4>
          </div>
          {setting.description && (
            <p className="text-xs text-gray-600 dark:text-gray-400">{setting.description}</p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3 ml-4">
        {setting.type === 'toggle' && (
          <button
            onClick={handleToggle}
            className={`
              relative inline-flex h-6 w-11 items-center rounded-full transition-colors
              ${setting.value ? 'bg-orange-500' : 'bg-gray-300 dark:bg-gray-600'}
            `}
          >
            <span
              className={`
                inline-block h-4 w-4 transform rounded-full bg-white transition-transform
                ${setting.value ? 'translate-x-6' : 'translate-x-1'}
              `}
            />
          </button>
        )}

        {setting.type === 'select' && (
          <select
            value={setting.value as string}
            onChange={handleSelectChange}
            className="px-3 py-1.5 text-sm border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          >
            {setting.options?.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        )}

        {setting.type === 'input' && (
          <input
            type="text"
            value={setting.value as string}
            onChange={handleInputChange}
            className="px-3 py-1.5 text-sm border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent w-48 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          />
        )}

        {setting.type === 'button' && (
          <Button
            variant="outline"
            onClick={() => setting.action?.()}
            className="text-xs"
          >
            {setting.label}
          </Button>
        )}

        {setting.type === 'link' && (
          <ExternalLink className="w-4 h-4 text-gray-400 dark:text-gray-500" />
        )}

        {setting.type !== 'toggle' && setting.type !== 'select' && setting.type !== 'input' && setting.type !== 'button' && (
          <ChevronRight className="w-5 h-5 text-gray-400 dark:text-gray-500 group-hover:text-gray-600 dark:group-hover:text-gray-400 transition-colors" />
        )}
      </div>
    </div>
  );
};

