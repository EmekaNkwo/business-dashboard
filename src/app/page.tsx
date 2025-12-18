import { Header } from "@/components/dashboard/Header";
import { SummarySection } from "@/components/dashboard/summary/SummarySection";
import { ActivitySection } from "@/components/dashboard/activity/ActivitySection";
import { TransactionHistory } from "@/components/dashboard/transactions/TransactionHistory";
import { BusinessPrompt } from "@/components/dashboard/business-prompt/BusinessPrompt";

import { bg } from "@/lib/theme";

export default function Home() {
  return (
    <div className={bg.page}>
      <Header />

      <main className="mx-14 px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Summary & Business Prompt */}
          <div className="lg:col-span-2 space-y-6">
            <SummarySection />
            <BusinessPrompt />
          </div>

          {/* Right Column - Activity & Transactions */}
          <div className="space-y-6">
            <ActivitySection />
            <TransactionHistory />
          </div>
        </div>
      </main>
    </div>
  );
}
