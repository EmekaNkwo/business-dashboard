"use client";

import { ActivityCard } from "./ActivityCard";
import { ActivitySectionHeader } from "./ActivitySectionHeader";
import {
  Receipt,
  HandCoins,
  DollarSign,
  TrendingUp,
  PiggyBank,
  ArrowDownCircle,
} from "lucide-react";
import { useActivitySection } from "./useActivitySection";
import { useActivityStore } from "@/store/activityStore";
import { useEffect, useMemo } from "react";
import { text, cn } from "@/lib/theme";

// Map title to icon component
const getIconForTitle = (title: string, dark: boolean = false) => {
  const iconProps = dark
    ? { className: "w-5 h-5 text-white" }
    : { className: "w-5 h-5 text-orange-600" };

  switch (title.toLowerCase()) {
    case "receipts":
      return <Receipt {...iconProps} />;
    case "contributions":
      return <HandCoins {...iconProps} />;
    case "ours":
      return <DollarSign {...iconProps} />;
    case "investments":
      return (
        <TrendingUp
          className={`w-5 h-5 ${dark ? "text-white" : "text-blue-600"}`}
        />
      );
    case "savings":
      return (
        <PiggyBank
          className={`w-5 h-5 ${dark ? "text-white" : "text-green-600"}`}
        />
      );
    case "expenses":
      return (
        <ArrowDownCircle
          className={`w-5 h-5 ${dark ? "text-white" : "text-red-600"}`}
        />
      );
    default:
      return <Receipt {...iconProps} />;
  }
};

export const ActivitySection = () => {
  const { handleFilterClick, handleExpandClick } = useActivitySection();
  const { activityData, fetchActivityData, loading } = useActivityStore();

  useEffect(() => {
    fetchActivityData();
  }, [fetchActivityData]);

  // Determine which card should be dark (Ours)
  const activityCards = useMemo(() => {
    return activityData.map((item) => {
      const isOurs = item.title.toLowerCase() === "ours";
      return {
        ...item,
        dark: isOurs,
        icon: getIconForTitle(item.title, isOurs),
      };
    });
  }, [activityData]);

  if (loading) {
    return (
      <div className="space-y-4">
        <ActivitySectionHeader
          onFilterClick={handleFilterClick}
          onExpandClick={handleExpandClick}
        />
        <div className={cn("text-center py-8", text.tertiary)}>
          Loading activity data...
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <ActivitySectionHeader
        onFilterClick={handleFilterClick}
        onExpandClick={handleExpandClick}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {activityCards.map((item) => (
          <ActivityCard
            key={item.id}
            icon={item.icon}
            title={item.title}
            value={item.value}
            trend={item.trend}
            trendPositive={item.trendPositive}
            dark={item.dark}
            chartData={item.chartData}
          />
        ))}
      </div>
    </div>
  );
};
