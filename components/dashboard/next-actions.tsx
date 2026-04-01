import { CalendarCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import type { NextAction } from "@/types";

export function NextActions({ items }: { items: NextAction[] }) {
  return (
    <div className="bg-card p-6 rounded-lg border border-border shadow-sm">
      <h4 className="text-lg font-bold flex items-center gap-x-2 mb-6">
        <CalendarCheck className="h-5 w-5 text-primary" />
        Next Actions
      </h4>
      <div className="space-y-6">
        {items.map((item, i) => (
          <div
            key={item.id}
            className={cn(
              "relative pl-6 border-l-2",
              item.urgent ? "border-primary" : "border-border"
            )}
          >
            <span
              className={cn(
                "absolute -left-[5px] top-0 w-2 h-2 rounded-full",
                item.urgent ? "bg-primary" : "bg-muted-foreground/40"
              )}
            />
            <p
              className={cn(
                "text-[10px] font-bold uppercase tracking-widest mb-1",
                item.urgent ? "text-primary" : "text-muted-foreground"
              )}
            >
              {item.date}
            </p>
            <h5 className="text-sm font-bold">{item.title}</h5>
            <p className="text-xs text-muted-foreground">{item.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
