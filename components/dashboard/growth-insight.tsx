import { Sparkles } from "lucide-react";

export function GrowthInsight() {
  return (
    <div className="bg-card p-6 rounded-lg border border-primary/20 shadow-sm">
      <div className="flex items-center gap-x-2 mb-4">
        <div className="p-1.5 bg-primary/10 rounded-lg text-primary">
          <Sparkles className="h-5 w-5" />
        </div>
        <h4 className="font-bold">Growth Insight</h4>
      </div>
      <p className="text-sm leading-relaxed text-muted-foreground">
        Your skill graph has grown{" "}
        <span className="font-bold text-primary">12%</span> this month. You
        added <span className="font-bold">15 new nodes</span> from your latest
        transcript upload.
      </p>
      <a
        href="/graph"
        className="mt-4 block text-xs font-bold text-primary hover:underline"
      >
        Review 3 pending skill suggestions →
      </a>
    </div>
  );
}
