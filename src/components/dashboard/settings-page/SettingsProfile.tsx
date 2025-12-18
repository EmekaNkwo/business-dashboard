'use client';

import { Card } from '../../ui/Card';
import { Camera, Edit2 } from 'lucide-react';
import { Button } from '../../ui/Button';

export const SettingsProfile: React.FC = () => {
  return (
    <Card>
      <div className="flex items-center gap-6">
        <div className="relative">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-white text-2xl font-bold">
            UZ
          </div>
          <button className="absolute bottom-0 right-0 p-2 bg-white dark:bg-gray-800 rounded-full shadow-md border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            <Camera className="w-4 h-4 text-gray-600 dark:text-gray-400" />
          </button>
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-1">Uzul</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">uzul@investiq.com</p>
          <Button variant="outline" icon={<Edit2 className="w-4 h-4" />}>
            Edit Profile
          </Button>
        </div>
      </div>
    </Card>
  );
};

