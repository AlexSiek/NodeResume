import { Info, History } from "lucide-react";
import { KpiCard } from "@/components/dashboard/kpi-card";
import { ActivityFeed } from "@/components/dashboard/activity-feed";
import { NextActions } from "@/components/dashboard/next-actions";
import { GrowthInsight } from "@/components/dashboard/growth-insight";
import { BottomActionBar } from "@/components/dashboard/bottom-action-bar";
import {
  mockDashboardKpis,
  mockActivityFeed,
  mockNextActions,
} from "@/lib/mock-data";

export default function DashboardPage() {
  return (
    <div className="space-y-8 pb-24">
      {/* BYOK Banner */}
      <div className="bg-primary/5 border border-primary/20 p-3 rounded-lg flex items-center gap-x-3">
        <Info className="h-4 w-4 text-primary flex-shrink-0" />
        <p className="text-sm text-primary font-medium">
          Connect an AI provider in Settings to unlock smart features.
        </p>
      </div>

      {/* Greeting */}
      <div className="space-y-1">
        <h2 className="text-2xl font-bold">Welcome back to NodeResume</h2>
        <p className="text-muted-foreground">
          Here&apos;s what&apos;s happening with your career progression today.
        </p>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {mockDashboardKpis.map((kpi) => (
          <KpiCard key={kpi.label} {...kpi} />
        ))}
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Recent Activity */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center justify-between">
            <h4 className="text-lg font-bold flex items-center gap-x-2">
              <History className="h-5 w-5 text-primary" />
              Recent Activity
            </h4>
            <button className="text-sm font-semibold text-primary hover:underline">
              View All
            </button>
          </div>
          <ActivityFeed items={mockActivityFeed} />
        </div>

        {/* Right column */}
        <div className="lg:col-span-5 space-y-6">
          <NextActions items={mockNextActions} />
          <GrowthInsight />
        </div>
      </div>

      {/* Bottom Action Bar */}
      <BottomActionBar />
    </div>
  );
}
