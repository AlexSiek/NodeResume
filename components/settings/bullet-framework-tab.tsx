"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import type { BulletFramework } from "@/types";

const frameworks: {
  name: BulletFramework;
  description: string;
  example: string;
}[] = [
  {
    name: "STAR",
    description: "Situation, Task, Action, Result",
    example: '"Led migration of 3 microservices (S), tasked with reducing latency (T), implemented Redis caching (A), achieving 40% speedup (R)."',
  },
  {
    name: "XYZ",
    description: "Accomplished X, by doing Y, measured by Z",
    example: '"Reduced API latency by 15% by optimizing PostgreSQL queries across 5 core e-commerce modules."',
  },
  {
    name: "CAR",
    description: "Challenge, Action, Result",
    example: '"Facing 30% cart abandonment (C), redesigned checkout flow (A), improving conversion by 22% (R)."',
  },
  {
    name: "PAR",
    description: "Problem, Action, Result",
    example: '"Identified memory leak in production (P), implemented heap profiling and fixes (A), reduced crashes by 90% (R)."',
  },
  {
    name: "SOAR",
    description: "Situation, Obstacle, Action, Result",
    example: '"During peak traffic (S), legacy system hit capacity (O), designed auto-scaling solution (A), handling 10x load (R)."',
  },
  {
    name: "Action-Benefit",
    description: "Direct action → measurable benefit",
    example: '"Built CI/CD pipeline with GitHub Actions → cut deploy time from 45min to 8min."',
  },
];

const sectionDefaults: { section: string; framework: BulletFramework }[] = [
  { section: "Experience", framework: "XYZ" },
  { section: "Projects", framework: "XYZ" },
  { section: "Education", framework: "STAR" },
  { section: "Leadership", framework: "CAR" },
];

export function BulletFrameworkTab() {
  const [active, setActive] = useState<BulletFramework>("XYZ");

  return (
    <section className="space-y-8">
      <h2 className="text-2xl font-bold tracking-tight">Bullet Framework</h2>

      {/* Framework cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {frameworks.map((f) => (
          <button
            key={f.name}
            onClick={() => setActive(f.name)}
            className={cn(
              "p-5 rounded-xl border text-left transition-all",
              active === f.name
                ? "border-2 border-primary bg-primary/5"
                : "border-border hover:border-primary/50"
            )}
          >
            <h3 className="font-bold">{f.name}</h3>
            <p className="text-xs text-muted-foreground mt-1">
              {f.description}
            </p>
            <p className="text-xs text-muted-foreground mt-3 italic leading-relaxed">
              {f.example}
            </p>
          </button>
        ))}
      </div>

      {/* Per-section override table */}
      <div className="space-y-4">
        <h4 className="text-sm font-bold">Per-Section Defaults</h4>
        <div className="overflow-hidden rounded-xl border border-border">
          <table className="w-full text-left text-sm">
            <thead className="bg-muted text-muted-foreground font-bold text-[11px] uppercase">
              <tr>
                <th className="px-6 py-3 border-b border-border">Section</th>
                <th className="px-6 py-3 border-b border-border">Framework</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border bg-card">
              {sectionDefaults.map((row) => (
                <tr key={row.section} className="hover:bg-muted/50 transition-colors">
                  <td className="px-6 py-4 font-medium">{row.section}</td>
                  <td className="px-6 py-4">
                    <span className="text-xs font-bold bg-primary/10 text-primary px-2 py-1 rounded">
                      {row.framework}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
