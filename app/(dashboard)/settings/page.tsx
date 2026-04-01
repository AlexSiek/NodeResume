"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { ProfileTab } from "@/components/settings/profile-tab";
import { ResumeDefaultsTab } from "@/components/settings/resume-defaults-tab";
import { BulletFrameworkTab } from "@/components/settings/bullet-framework-tab";
import { ConnectedAccountsTab } from "@/components/settings/connected-accounts-tab";
import { AiProviderTab } from "@/components/settings/ai-provider-tab";
import { DataPrivacyTab } from "@/components/settings/data-privacy-tab";
import { NotificationsTab } from "@/components/settings/notifications-tab";
import { AppearanceTab } from "@/components/settings/appearance-tab";

const tabs = [
  { group: "General", items: [
    { id: "profile", label: "Profile" },
    { id: "resume-defaults", label: "Resume Defaults" },
    { id: "bullet-framework", label: "Bullet Framework" },
  ]},
  { group: "Integration", items: [
    { id: "connected-accounts", label: "Connected Accounts" },
    { id: "ai-provider", label: "AI Provider" },
  ]},
  { group: "System", items: [
    { id: "data-privacy", label: "Data & Privacy" },
    { id: "notifications", label: "Notifications" },
    { id: "appearance", label: "Appearance" },
  ]},
];

const tabContent: Record<string, React.ReactNode> = {
  profile: <ProfileTab />,
  "resume-defaults": <ResumeDefaultsTab />,
  "bullet-framework": <BulletFrameworkTab />,
  "connected-accounts": <ConnectedAccountsTab />,
  "ai-provider": <AiProviderTab />,
  "data-privacy": <DataPrivacyTab />,
  notifications: <NotificationsTab />,
  appearance: <AppearanceTab />,
};

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("ai-provider");

  return (
    <div className="flex gap-0 -mx-4 md:-mx-8 -mt-4 md:-mt-8 min-h-[calc(100vh-4rem)]">
      {/* Left tab nav */}
      <nav className="hidden md:block w-[220px] bg-muted/50 border-r border-border p-6 space-y-1 flex-shrink-0">
        {tabs.map((group) => (
          <div key={group.group}>
            <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-3 mt-5 first:mt-0 px-3">
              {group.group}
            </div>
            {group.items.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "w-full text-left px-3 py-2 text-sm rounded-lg transition-colors",
                  activeTab === tab.id
                    ? "text-primary font-bold bg-primary/10"
                    : "text-muted-foreground hover:text-primary"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        ))}
      </nav>

      {/* Mobile tab select */}
      <div className="md:hidden px-4 pt-4 pb-2">
        <select
          value={activeTab}
          onChange={(e) => setActiveTab(e.target.value)}
          className="w-full rounded-lg border border-border bg-card px-3 py-2 text-sm"
        >
          {tabs.flatMap((g) =>
            g.items.map((t) => (
              <option key={t.id} value={t.id}>
                {g.group} — {t.label}
              </option>
            ))
          )}
        </select>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6 md:p-12 max-w-4xl">
        {tabContent[activeTab]}
      </div>
    </div>
  );
}
