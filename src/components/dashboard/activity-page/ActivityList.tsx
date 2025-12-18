'use client';

import { ActivityCard } from './ActivityCard';
import { ActivityItem } from './activityPageData';

interface ActivityListProps {
  activities: ActivityItem[];
  onActivityClick?: (activity: ActivityItem) => void;
}

export const ActivityList: React.FC<ActivityListProps> = ({
  activities,
  onActivityClick,
}) => {
  if (activities.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 dark:text-gray-400 mb-2">No activities found</p>
        <p className="text-sm text-gray-400 dark:text-gray-500">Try adjusting your filters</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {activities.map((activity) => (
        <ActivityCard
          key={activity.id}
          activity={activity}
          onClick={onActivityClick}
        />
      ))}
    </div>
  );
};

