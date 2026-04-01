import { Send, PenLine, CheckCircle, Upload } from "lucide-react";
import type { ActivityItem } from "@/types";

const iconMap = {
  application: { icon: Send, bg: "bg-blue-50", color: "text-primary" },
  graph: { icon: PenLine, bg: "bg-purple-50", color: "text-purple-600" },
  interview: { icon: CheckCircle, bg: "bg-emerald-50", color: "text-emerald-600" },
  import: { icon: Upload, bg: "bg-amber-50", color: "text-amber-600" },
} as const;

export function ActivityFeed({ items }: { items: ActivityItem[] }) {
  return (
    <div className="space-y-4">
      {items.map((item) => {
        const { icon: Icon, bg, color } = iconMap[item.type];
        return (
          <div
            key={item.id}
            className="bg-card p-5 rounded-lg border border-border shadow-sm flex gap-x-4"
          >
            <div
              className={`w-10 h-10 rounded-full ${bg} flex items-center justify-center flex-shrink-0`}
            >
              <Icon className={`h-4 w-4 ${color}`} />
            </div>
            <div className="flex-grow min-w-0">
              <div className="flex justify-between items-start">
                <h5 className="font-bold text-sm">{item.title}</h5>
                <span className="text-[10px] font-mono text-muted-foreground uppercase flex-shrink-0 ml-2">
                  {item.time}
                </span>
              </div>
              <p className="text-sm text-muted-foreground">{item.description}</p>
              {item.metadata && (
                <div className="mt-2 flex gap-x-2">
                  {item.metadata.split(" · ").map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] bg-muted px-2 py-0.5 rounded text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
