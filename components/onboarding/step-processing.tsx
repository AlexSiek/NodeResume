"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const logLines = [
  "Parsing resume document...",
  "Extracting technical skills...",
  "Identifying work experience...",
  "Mapping education history...",
  "Detecting project portfolio...",
  "Building skill connections...",
  "Calculating proficiency scores...",
  "Generating skill graph nodes...",
  "Graph complete — 142 nodes found!",
];

export function StepProcessing() {
  const [visibleLines, setVisibleLines] = useState(0);
  const router = useRouter();

  useEffect(() => {
    if (visibleLines < logLines.length) {
      const timer = setTimeout(
        () => setVisibleLines((v) => v + 1),
        600
      );
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => router.push("/"), 1500);
      return () => clearTimeout(timer);
    }
  }, [visibleLines, router]);

  return (
    <div className="space-y-8 text-center">
      <div className="space-y-3">
        <h2 className="text-2xl font-bold">Building your skill graph...</h2>
        <p className="text-muted-foreground text-sm">
          This usually takes a few seconds.
        </p>
      </div>

      {/* Animated dots */}
      <div className="flex justify-center gap-3">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-3 h-3 rounded-full bg-primary animate-bounce"
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </div>

      {/* Log lines */}
      <div className="max-w-md mx-auto bg-muted rounded-xl p-4 text-left font-mono text-xs space-y-1">
        {logLines.slice(0, visibleLines).map((line, i) => (
          <div
            key={i}
            className={
              i === logLines.length - 1
                ? "text-success font-bold"
                : "text-muted-foreground"
            }
          >
            {line}
          </div>
        ))}
        {visibleLines < logLines.length && (
          <div className="text-primary animate-pulse">_</div>
        )}
      </div>
    </div>
  );
}
