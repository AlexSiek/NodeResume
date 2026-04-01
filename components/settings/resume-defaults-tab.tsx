"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import type { TemplateName } from "@/types";

const templates: { name: TemplateName; atsRisk?: boolean }[] = [
  { name: "Harvard OCS" },
  { name: "Stanford VMock" },
  { name: "MIT EECS" },
  { name: "Jake's Resume" },
  { name: "Deedy CV", atsRisk: true },
  { name: "WSO Finance" },
  { name: "Europass" },
  { name: "Google XYZ" },
  { name: "Classic ATS" },
];

const colors = [
  "bg-blue-100", "bg-emerald-100", "bg-amber-100", "bg-violet-100",
  "bg-rose-100", "bg-cyan-100", "bg-orange-100", "bg-lime-100", "bg-slate-100",
];

export function ResumeDefaultsTab() {
  const [active, setActive] = useState<TemplateName>("Classic ATS");

  return (
    <section className="space-y-6">
      <div className="flex items-end justify-between">
        <h2 className="text-2xl font-bold tracking-tight">Resume Defaults</h2>
        <span className="text-xs font-medium text-primary cursor-pointer hover:underline">
          View All Templates
        </span>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {templates.map((t, i) => (
          <button
            key={t.name}
            onClick={() => setActive(t.name)}
            className="space-y-2 group text-left"
          >
            <div
              className={cn(
                "aspect-[3/4] rounded-xl border transition-all overflow-hidden relative flex items-center justify-center",
                active === t.name
                  ? "border-2 border-primary bg-primary/5"
                  : "border-border hover:border-primary/50",
                colors[i % colors.length]
              )}
            >
              <span className="text-2xl font-black text-foreground/20">
                {t.name.split(" ")[0]}
              </span>
              {active === t.name && (
                <div className="absolute inset-0 bg-primary/10 flex items-center justify-center">
                  <span className="bg-primary text-primary-foreground text-[10px] font-black px-2 py-1 rounded">
                    ACTIVE
                  </span>
                </div>
              )}
            </div>
            <p
              className={cn(
                "text-xs font-bold text-center",
                active === t.name ? "text-primary" : "text-foreground"
              )}
            >
              {t.name}
              {t.atsRisk && (
                <span className="block text-[10px] text-warning font-medium">
                  ATS Risk
                </span>
              )}
            </p>
          </button>
        ))}
      </div>
    </section>
  );
}
