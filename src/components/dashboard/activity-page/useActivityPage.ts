import { useState, useMemo, useCallback } from 'react';
import { activityItems, ActivityItem, ActivityType, ActivityStatus } from './activityPageData';

export const useActivityPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTypes, setSelectedTypes] = useState<ActivityType[]>([]);
  const [selectedStatuses, setSelectedStatuses] = useState<ActivityStatus[]>([]);
  const [showFilters, setShowFilters] = useState(false);

  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
  }, []);

  const handleTypeToggle = useCallback((type: ActivityType) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  }, []);

  const handleStatusToggle = useCallback((status: ActivityStatus) => {
    setSelectedStatuses((prev) =>
      prev.includes(status) ? prev.filter((s) => s !== status) : [...prev, status]
    );
  }, []);

  const handleClearFilters = useCallback(() => {
    setSelectedTypes([]);
    setSelectedStatuses([]);
  }, []);

  const handleActivityClick = useCallback((activity: ActivityItem) => {
    console.log('Activity clicked:', activity);
    // Handle activity click (show details, navigate, etc.)
  }, []);

  const toggleFilters = useCallback(() => {
    setShowFilters((prev) => !prev);
  }, []);

  const filteredActivities = useMemo(() => {
    return activityItems.filter((activity) => {
      // Search filter
      const matchesSearch =
        searchQuery === '' ||
        activity.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        activity.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        activity.category?.toLowerCase().includes(searchQuery.toLowerCase());

      // Type filter
      const matchesType =
        selectedTypes.length === 0 || selectedTypes.includes(activity.type);

      // Status filter
      const matchesStatus =
        selectedStatuses.length === 0 || selectedStatuses.includes(activity.status);

      return matchesSearch && matchesType && matchesStatus;
    });
  }, [searchQuery, selectedTypes, selectedStatuses]);

  return {
    searchQuery,
    selectedTypes,
    selectedStatuses,
    showFilters,
    filteredActivities,
    handleSearch,
    handleTypeToggle,
    handleStatusToggle,
    handleClearFilters,
    handleActivityClick,
    toggleFilters,
  };
};

