"use client";

import { useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  Sparkles,
  AlertTriangle,
  MessageSquare,
  GripVertical,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { mockResume } from "@/lib/mock-data";
import type { TemplateName, BulletFramework } from "@/types";

const templates: TemplateName[] = [
  "Harvard OCS", "Stanford VMock", "MIT EECS", "Jake's Resume",
  "Deedy CV", "WSO Finance", "Europass", "Google XYZ", "Classic ATS",
];
const frameworks: BulletFramework[] = [
  "STAR", "XYZ", "CAR", "PAR", "SOAR", "Action-Benefit",
];

export default function ResumeBuilderPage() {
  const r = mockResume;
  const [template, setTemplate] = useState<TemplateName>(r.template);
  const [framework, setFramework] = useState<BulletFramework>(r.framework);
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    r.sections.forEach((s) => (init[s.id] = s.collapsed));
    return init;
  });
  const [chatOpen, setChatOpen] = useState(false);

  const toggle = (id: string) =>
    setCollapsed((c) => ({ ...c, [id]: !c[id] }));

  return (
    <div className="space-y-4">
      {/* Top toolbar */}
      <div className="flex flex-wrap items-center gap-3 bg-card border border-border rounded-lg p-3">
        <select
          value={template}
          onChange={(e) => setTemplate(e.target.value as TemplateName)}
          className="text-sm rounded-lg border border-border bg-background px-3 py-1.5 font-medium"
        >
          {templates.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>

        <div className="h-4 w-px bg-border" />

        <Badge className="bg-primary/10 text-primary border-primary/20 font-bold">
          {r.matchScore}% Match — {r.targetJob} at {r.targetCompany}
        </Badge>

        <div className="h-4 w-px bg-border" />

        <div className="flex gap-1">
          {frameworks.map((f) => (
            <button
              key={f}
              onClick={() => setFramework(f)}
              className={cn(
                "px-2 py-1 text-[11px] font-medium rounded transition-colors",
                framework === f
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted"
              )}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Split pane */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 min-h-[700px]">
        {/* Editor */}
        <div className="space-y-2 overflow-y-auto max-h-[calc(100vh-14rem)]">
          {r.sections.map((section, i) => (
            <div
              key={section.id}
              className="bg-card border border-border rounded-lg overflow-hidden"
            >
              <button
                onClick={() => toggle(section.id)}
                className="w-full flex items-center gap-2 p-3 text-left hover:bg-muted/50 transition-colors"
              >
                <GripVertical className="h-4 w-4 text-muted-foreground/50" />
                <span className="text-xs font-bold text-muted-foreground w-5">
                  {i + 1}
                </span>
                {collapsed[section.id] ? (
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-muted-foreground" />
                )}
                <span className="text-sm font-bold flex-1">
                  {section.title}
                </span>
              </button>

              {!collapsed[section.id] && (
                <div className="px-4 pb-4 space-y-3">
                  {section.entries.map((entry) => (
                    <div key={entry.id} className="space-y-2">
                      {entry.title && (
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-bold">{entry.title}</p>
                            <p className="text-xs text-muted-foreground">
                              {entry.subtitle}
                              {entry.location && ` — ${entry.location}`}
                            </p>
                          </div>
                          {entry.startDate && (
                            <span className="text-xs text-muted-foreground">
                              {entry.startDate} – {entry.endDate}
                            </span>
                          )}
                        </div>
                      )}
                      {entry.bullets.map((bullet) => (
                        <div
                          key={bullet.id}
                          className="flex items-start gap-2 group"
                        >
                          <span className="text-muted-foreground mt-1.5">•</span>
                          <p className="text-sm flex-1">{bullet.text}</p>
                          <button className="opacity-0 group-hover:opacity-100 transition-opacity text-primary">
                            <Sparkles className="h-3.5 w-3.5" />
                          </button>
                          {bullet.aiRefined && (
                            <Badge
                              variant="secondary"
                              className="text-[9px] px-1 flex-shrink-0"
                            >
                              AI
                            </Badge>
                          )}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Preview */}
        <div className="relative">
          <div className="bg-white border border-border rounded-lg shadow-sm p-8 text-[12px] leading-relaxed text-gray-800 overflow-y-auto max-h-[calc(100vh-14rem)]">
            {/* Resume preview */}
            <div className="text-center mb-4 border-b border-gray-200 pb-3">
              <h1 className="text-lg font-black uppercase tracking-wide text-gray-900">
                Julian Martinez
              </h1>
              <p className="text-[11px] text-gray-500 mt-1">
                +65 8292 1010 | julian@martinez.io | linkedin.com/in/julian-m
              </p>
            </div>

            {r.sections
              .filter((s) => s.type !== "contact")
              .map((section) => (
                <div key={section.id} className="mb-4">
                  <h2 className="text-[11px] font-black uppercase tracking-wider text-gray-900 border-b border-gray-300 pb-1 mb-2">
                    {section.title}
                  </h2>
                  {section.entries.map((entry) => (
                    <div key={entry.id} className="mb-2">
                      {entry.title && (
                        <div className="flex justify-between">
                          <div>
                            <span className="font-bold">{entry.title}</span>
                            {entry.subtitle && (
                              <span className="text-gray-500">
                                {" "}
                                — {entry.subtitle}
                                {entry.location && `, ${entry.location}`}
                              </span>
                            )}
                          </div>
                          {entry.startDate && (
                            <span className="text-gray-500 text-[11px]">
                              {entry.startDate} – {entry.endDate}
                            </span>
                          )}
                        </div>
                      )}
                      <ul className="mt-1 space-y-0.5">
                        {entry.bullets.map((b) => (
                          <li key={b.id} className="flex gap-1.5">
                            <span className="text-gray-400">•</span>
                            <span>{b.text}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ))}
          </div>

          {/* Page count warning */}
          {r.pageCount > 1 && (
            <div className="absolute bottom-2 left-2 right-2 bg-warning/10 border border-warning/30 rounded-lg p-2 flex items-center justify-between">
              <div className="flex items-center gap-2 text-warning text-xs font-medium">
                <AlertTriangle className="h-4 w-4" />
                <span>{r.pageCount} pages</span>
              </div>
              <button className="text-xs text-primary font-bold hover:underline">
                Suggest cuts
              </button>
            </div>
          )}
        </div>
      </div>

      {/* AI Chat Drawer */}
      <div
        className={cn(
          "fixed bottom-0 right-0 left-0 md:left-[260px] bg-card border-t border-border shadow-2xl transition-all duration-300 z-30",
          chatOpen ? "h-[300px]" : "h-12"
        )}
      >
        <button
          onClick={() => setChatOpen(!chatOpen)}
          className="w-full h-12 px-6 flex items-center justify-between text-sm hover:bg-muted/50 transition-colors"
        >
          <div className="flex items-center gap-2">
            <MessageSquare className="h-4 w-4 text-primary" />
            <span className="font-medium">NodeResume AI Assistant</span>
            <span className="text-xs text-success">Online</span>
          </div>
          <ChevronDown
            className={cn(
              "h-4 w-4 transition-transform",
              chatOpen && "rotate-180"
            )}
          />
        </button>
        {chatOpen && (
          <div className="p-4 h-[calc(300px-3rem)] flex flex-col">
            <div className="flex-1 overflow-y-auto space-y-3 mb-3">
              <div className="bg-muted rounded-lg p-3 max-w-[80%] text-sm">
                I can help you refine bullet points, suggest improvements, or
                rewrite sections. What would you like to work on?
              </div>
            </div>
            <div className="flex gap-2">
              <Input placeholder="Describe an experience or ask for improvements..." />
              <Button size="sm">Send</Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
