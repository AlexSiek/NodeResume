"use client";

import { useState } from "react";
import { Cloud, HardDrive, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import type { StorageMode } from "@/types";

const storageModes: {
  mode: StorageMode;
  label: string;
  description: string;
  icon: React.ElementType;
}[] = [
  {
    mode: "cloud",
    label: "Cloud",
    description: "Data stored encrypted on our servers. Access from any device. Automatic backups.",
    icon: Cloud,
  },
  {
    mode: "hybrid",
    label: "Hybrid",
    description: "Sensitive data stays local, metadata syncs to cloud. Best balance of privacy and convenience.",
    icon: RefreshCw,
  },
  {
    mode: "local",
    label: "Local-Only",
    description: "All data stays on your device. Maximum privacy. You manage your own backups.",
    icon: HardDrive,
  },
];

export function DataPrivacyTab() {
  const [active, setActive] = useState<StorageMode>("cloud");

  return (
    <section className="space-y-8">
      <h2 className="text-2xl font-bold tracking-tight">Data & Privacy</h2>

      <div className="space-y-4">
        <h4 className="text-sm font-bold">Storage Mode</h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {storageModes.map((s) => (
            <button
              key={s.mode}
              onClick={() => setActive(s.mode)}
              className={cn(
                "p-6 rounded-xl border text-left transition-all",
                active === s.mode
                  ? "border-2 border-primary bg-primary/5"
                  : "border-border hover:border-primary/50"
              )}
            >
              <s.icon
                className={cn(
                  "h-8 w-8 mb-4",
                  active === s.mode ? "text-primary" : "text-muted-foreground"
                )}
              />
              <h3 className="font-bold">{s.label}</h3>
              <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                {s.description}
              </p>
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <h4 className="text-sm font-bold">Data Management</h4>
        <div className="flex flex-wrap gap-3">
          <Button variant="outline">Export .skillgraph</Button>
          <Button variant="outline">Import .skillgraph</Button>
          <Button variant="outline" className="text-destructive border-destructive/30 hover:bg-destructive/5">
            Delete All Data
          </Button>
        </div>
      </div>
    </section>
  );
}
