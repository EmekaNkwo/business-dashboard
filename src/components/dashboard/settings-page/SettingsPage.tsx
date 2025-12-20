"use client";

import { Header } from "../Header";
import { SettingsProfile } from "./SettingsProfile";
import { SettingsSection } from "./SettingsSection";
import { ExportImportSection } from "./ExportImportSection";
import { useSettingsPage } from "./useSettingsPage";
import { bg } from "@/lib/theme";

export const SettingsPage = () => {
  const { sections, handleSettingChange } = useSettingsPage();

  return (
    <div className={bg.page}>
      <Header
        title="Settings"
        subtitle="Manage your account settings and preferences"
        showActionButtons={false}
      />

      <main className="mx-14 px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          <SettingsProfile />

          {sections.map((section) => (
            <SettingsSection
              key={section.id}
              section={section}
              onSettingChange={handleSettingChange}
            />
          ))}
          <ExportImportSection />
        </div>
      </main>
    </div>
  );
};
