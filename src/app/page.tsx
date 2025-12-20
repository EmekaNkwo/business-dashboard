"use client";

import { useState } from "react";
import { Header } from "@/components/dashboard/Header";
import { SummarySection } from "@/components/dashboard/summary/SummarySection";
import { ActivitySection } from "@/components/dashboard/activity/ActivitySection";
import { TransactionHistory } from "@/components/dashboard/transactions/TransactionHistory";
import { BusinessPrompt } from "@/components/dashboard/business-prompt/BusinessPrompt";
import { DashboardCustomizationModal } from "@/components/dashboard/customization/DashboardCustomizationModal";
import { useDashboardCustomization } from "@/components/dashboard/customization/useDashboardCustomization";
import { bg } from "@/lib/theme";

export default function Home() {
  const [showCustomization, setShowCustomization] = useState(false);
  const { widgets } = useDashboardCustomization();

  // Determine which widgets to show based on customization
  // If no widgets are configured, show all by default
  const showSummary =
    widgets.length === 0 || widgets.some((w) => w.widgetType === "summary");
  const showTransactions =
    widgets.length === 0 ||
    widgets.some((w) => w.widgetType === "transactions");
  const showActivity =
    widgets.length === 0 || widgets.some((w) => w.widgetType === "activity");

  return (
    <div className={bg.page}>
      <Header onCustomizeClick={() => setShowCustomization(true)} />
      <main className="mx-14 px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Summary & Business Prompt */}
          <div className="lg:col-span-2 space-y-6">
            {showSummary && <SummarySection />}
            <BusinessPrompt />
          </div>

          {/* Right Column - Activity & Transactions */}
          <div className="space-y-6">
            {showActivity && <ActivitySection />}
            {showTransactions && <TransactionHistory />}
          </div>
        </div>
      </main>
      <DashboardCustomizationModal
        isOpen={showCustomization}
        onClose={() => setShowCustomization(false)}
      />
    </div>
  );
}
