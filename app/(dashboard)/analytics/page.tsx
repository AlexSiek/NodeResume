"use client";

import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { AlertTriangle, Lightbulb, Info } from "lucide-react";
import { KpiCard } from "@/components/dashboard/kpi-card";
import {
  mockAnalyticsKpis,
  mockWeeklyApplications,
  mockFunnel,
  mockSkillDemand,
  mockSectorResponse,
  mockAiInsights,
} from "@/lib/mock-data";

const insightIcon = {
  warning: AlertTriangle,
  tip: Lightbulb,
  info: Info,
} as const;

const insightColor = {
  warning: "text-warning",
  tip: "text-success",
  info: "text-primary",
} as const;

export default function AnalyticsPage() {
  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold">Analytics & Insights</h2>

      {/* KPI row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {mockAnalyticsKpis.map((kpi) => (
          <KpiCard key={kpi.label} {...kpi} />
        ))}
      </div>

      {/* Charts grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Applications Over Time */}
        <div className="bg-card rounded-xl border border-border p-6">
          <h4 className="font-bold mb-4">Applications Over Time</h4>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={mockWeeklyApplications}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="day" tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
              <YAxis tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
              <Tooltip />
              <Area
                type="monotone"
                dataKey="applications"
                stroke="var(--primary)"
                fill="var(--primary)"
                fillOpacity={0.1}
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Conversion Funnel */}
        <div className="bg-card rounded-xl border border-border p-6">
          <h4 className="font-bold mb-4">Conversion Funnel</h4>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={mockFunnel} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis type="number" tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
              <YAxis dataKey="label" type="category" width={80} tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
              <Tooltip />
              <Bar dataKey="value" fill="var(--primary)" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Skills vs Market Demand */}
        <div className="bg-card rounded-xl border border-border p-6">
          <h4 className="font-bold mb-4">Skills vs Market Demand</h4>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={mockSkillDemand}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="skill" tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
              <YAxis tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
              <Tooltip />
              <Bar dataKey="demand" fill="var(--chart-2)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Response Rate by Sector */}
        <div className="bg-card rounded-xl border border-border p-6">
          <h4 className="font-bold mb-4">Response Rate by Sector</h4>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={mockSectorResponse}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="sector" tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" />
              <YAxis tick={{ fontSize: 12 }} stroke="var(--muted-foreground)" unit="%" />
              <Tooltip />
              <Bar dataKey="rate" fill="var(--chart-3)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* AI Insights */}
      <div className="bg-card rounded-xl border border-border p-6 space-y-4">
        <h4 className="font-bold">AI Insights</h4>
        <div className="space-y-3">
          {mockAiInsights.map((insight) => {
            const Icon = insightIcon[insight.type];
            return (
              <div
                key={insight.id}
                className="flex items-start gap-3 p-4 rounded-lg bg-muted/50"
              >
                <Icon
                  className={`h-5 w-5 mt-0.5 flex-shrink-0 ${insightColor[insight.type]}`}
                />
                <div>
                  <p className="text-sm font-bold">{insight.title}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {insight.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
