'use client';

import { ActivityItem } from './activityPageData';
import { getActivityTypeColor, getStatusColor, getStatusLabel, getAmountColor } from './activityUtils';
import { Card } from '../../ui/Card';

interface ActivityCardProps {
  activity: ActivityItem;
  onClick?: (activity: ActivityItem) => void;
}

export const ActivityCard: React.FC<ActivityCardProps> = ({
  activity,
  onClick,
}) => {
  return (
    <div onClick={() => onClick?.(activity)}>
      <Card className="hover:shadow-md transition-all duration-200 cursor-pointer group">
      <div className="flex items-start gap-4">
        {/* Icon */}
        <div className={`
          w-12 h-12 rounded-xl flex items-center justify-center text-2xl
          ${getActivityTypeColor(activity.type)}
          border-2 flex-shrink-0
          group-hover:scale-110 transition-transform
        `}>
          {activity.icon || '💼'}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between mb-2">
            <div className="flex-1">
              <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-1 group-hover:text-orange-600 dark:group-hover:text-orange-500 transition-colors">
                {activity.title}
              </h4>
              <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-1">
                {activity.description}
              </p>
            </div>
            <div className="text-right ml-4">
              <p className={`text-sm font-bold ${getAmountColor(activity.amount)}`}>
                {activity.amount}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {activity.category && (
                <span className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded">
                  {activity.category}
                </span>
              )}
              <span className="text-xs text-gray-500 dark:text-gray-400">
                {activity.date} • {activity.time}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className={`w-2 h-2 rounded-full ${getStatusColor(activity.status)}`}></span>
              <span className="text-xs text-gray-600 dark:text-gray-400 font-medium">
                {getStatusLabel(activity.status)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </Card>
    </div>
  );
};

