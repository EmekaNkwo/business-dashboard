"use client";

import { Header } from "../Header";
import { ActivityFilters } from "./ActivityFilters";
import { ActivityList } from "./ActivityList";
import { activityItems } from "./activityPageData";
import { useActivityPage } from "./useActivityPage";
import { bg, text, cn } from '@/lib/theme';

export const ActivityPage = () => {
  const {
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
  } = useActivityPage();

  return (
    <div className={bg.page}>
      <Header
        title="Activity"
        subtitle="View all your financial activities"
        showActionButtons={true}
        onSearch={handleSearch}
        onFilterClick={toggleFilters}
      />

      {showFilters && (
        <ActivityFilters
          selectedTypes={selectedTypes}
          selectedStatuses={selectedStatuses}
          onTypeToggle={handleTypeToggle}
          onStatusToggle={handleStatusToggle}
          onClear={handleClearFilters}
        />
      )}

      <main className="mx-14 px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <p className={cn('text-sm', text.secondary)}>
            Showing {filteredActivities.length} of {activityItems.length} activities
          </p>
        </div>

        <ActivityList
          activities={filteredActivities}
          onActivityClick={handleActivityClick}
        />
      </main>
    </div>
  );
};

