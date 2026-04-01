import { cn } from "@/lib/utils";
import type { KpiCard as KpiCardType } from "@/types";

export function KpiCard({ label, value, change, trend }: KpiCardType) {
  return (
    <div className="bg-card p-6 rounded-lg shadow-sm border border-border">
      <div className="flex justify-between items-start mb-2">
        <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
          {label}
        </span>
        <span
          className={cn(
            "text-[10px] px-2 py-0.5 rounded-full font-bold",
            trend === "up" && "bg-emerald-100 text-emerald-700",
            trend === "down" && "bg-amber-100 text-amber-700",
            trend === "neutral" && "bg-primary/10 text-primary"
          )}
        >
          {change}
        </span>
      </div>
      <h3 className="text-3xl font-bold">{value}</h3>
    </div>
  );
}
