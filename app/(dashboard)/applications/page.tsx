"use client";

import { useState } from "react";
import { Search, Plus, LayoutGrid, List, Clock } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { mockApplications } from "@/lib/mock-data";
import type { Application, ApplicationStatus } from "@/types";

const columns: { status: ApplicationStatus; label: string; dimmed?: boolean }[] = [
  { status: "saved", label: "Saved" },
  { status: "applied", label: "Applied" },
  { status: "screening", label: "Screening" },
  { status: "interviewing", label: "Interviewing" },
  { status: "offer", label: "Offer" },
  { status: "rejected", label: "Rejected", dimmed: true },
  { status: "withdrawn", label: "Withdrawn", dimmed: true },
];

function matchColor(score: number) {
  if (score >= 90) return "bg-success/10 text-success";
  if (score >= 75) return "bg-primary/10 text-primary";
  return "bg-warning/10 text-warning";
}

export default function ApplicationsPage() {
  const [selected, setSelected] = useState<Application | null>(null);

  return (
    <div className="space-y-6">
      {/* Top bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <h2 className="text-2xl font-bold">Application Tracker</h2>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search..." className="pl-10 w-48" />
          </div>
          <div className="flex border border-border rounded-lg overflow-hidden">
            <button className="p-2 bg-primary text-primary-foreground">
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button className="p-2 text-muted-foreground hover:bg-muted">
              <List className="h-4 w-4" />
            </button>
            <button className="p-2 text-muted-foreground hover:bg-muted">
              <Clock className="h-4 w-4" />
            </button>
          </div>
          <Button size="sm" className="gap-1">
            <Plus className="h-4 w-4" />
            Add
          </Button>
        </div>
      </div>

      {/* Kanban */}
      <div className="flex gap-4 overflow-x-auto pb-4 -mx-4 px-4 md:-mx-8 md:px-8">
        {columns.map((col) => {
          const cards = mockApplications.filter(
            (a) => a.status === col.status
          );
          return (
            <div
              key={col.status}
              className={cn(
                "flex-shrink-0 w-[280px] space-y-3",
                col.dimmed && "opacity-60"
              )}
            >
              {/* Column header */}
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold">{col.label}</h3>
                <Badge variant="secondary" className="text-[10px]">
                  {cards.length}
                </Badge>
              </div>

              {/* Cards */}
              <div className="space-y-2 min-h-[200px] bg-muted/30 rounded-xl p-2">
                {cards.map((app) => (
                  <button
                    key={app.id}
                    onClick={() => setSelected(app)}
                    className="w-full text-left bg-card p-4 rounded-lg border border-border shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-sm font-bold truncate">
                          {app.jobTitle}
                        </p>
                        <p className="text-xs text-muted-foreground truncate">
                          {app.company}
                        </p>
                      </div>
                      <span
                        className={cn(
                          "text-[10px] font-bold px-2 py-0.5 rounded-full flex-shrink-0",
                          matchColor(app.matchScore)
                        )}
                      >
                        {app.matchScore}%
                      </span>
                    </div>
                    <div className="flex items-center justify-between mt-3">
                      <span className="text-[10px] text-muted-foreground">
                        {app.location}
                      </span>
                      <span className="text-[10px] text-muted-foreground">
                        {app.lastActivity}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Detail modal */}
      <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
        <DialogContent className="max-w-lg">
          {selected && (
            <>
              <DialogHeader>
                <DialogTitle>{selected.jobTitle}</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Company</span>
                    <p className="font-medium">{selected.company}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Location</span>
                    <p className="font-medium">{selected.location}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Status</span>
                    <p className="font-medium capitalize">{selected.status}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Match</span>
                    <p className="font-bold text-primary">
                      {selected.matchScore}%
                    </p>
                  </div>
                </div>
                {selected.notes && (
                  <div>
                    <span className="text-sm text-muted-foreground">Notes</span>
                    <p className="text-sm mt-1">{selected.notes}</p>
                  </div>
                )}
                {selected.tasks.length > 0 && (
                  <div>
                    <span className="text-sm text-muted-foreground">Tasks</span>
                    <div className="mt-1 space-y-1">
                      {selected.tasks.map((t) => (
                        <div key={t.id} className="flex items-center gap-2 text-sm">
                          <input
                            type="checkbox"
                            defaultChecked={t.completed}
                            className="rounded"
                          />
                          <span className={t.completed ? "line-through text-muted-foreground" : ""}>
                            {t.text}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
