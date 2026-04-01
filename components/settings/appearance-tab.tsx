"use client";

import { useTheme } from "next-themes";
import { Sun, Moon, Monitor } from "lucide-react";
import { cn } from "@/lib/utils";

const themes = [
  { id: "light", label: "Light", icon: Sun },
  { id: "dark", label: "Dark", icon: Moon },
  { id: "system", label: "System", icon: Monitor },
] as const;

export function AppearanceTab() {
  const { theme, setTheme } = useTheme();

  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-bold tracking-tight">Appearance</h2>
      <div className="space-y-4">
        <h4 className="text-sm font-bold">Theme</h4>
        <div className="grid grid-cols-3 gap-4 max-w-md">
          {themes.map((t) => (
            <button
              key={t.id}
              onClick={() => setTheme(t.id)}
              className={cn(
                "p-4 rounded-xl border flex flex-col items-center gap-3 transition-all",
                theme === t.id
                  ? "border-2 border-primary bg-primary/5"
                  : "border-border hover:border-primary/50"
              )}
            >
              <t.icon
                className={cn(
                  "h-6 w-6",
                  theme === t.id ? "text-primary" : "text-muted-foreground"
                )}
              />
              <span className="text-xs font-bold">{t.label}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
