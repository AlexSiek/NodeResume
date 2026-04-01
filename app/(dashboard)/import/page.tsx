"use client";

import { Info, Upload, FileText, Search } from "lucide-react";
import * as LucideIcons from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { mockImportSources, mockImportHistory } from "@/lib/mock-data";
import type { ImportSourceCategory } from "@/types";

const categoryOrder: ImportSourceCategory[] = [
  "Documents",
  "Developer",
  "Professional",
  "Learning",
  "Content",
  "Other",
];

function getIcon(name: string) {
  const Icon = (LucideIcons as unknown as Record<string, React.ElementType>)[name];
  return Icon ?? LucideIcons.FileQuestion;
}

export default function ImportPage() {
  const grouped = categoryOrder.map((cat) => ({
    category: cat,
    sources: mockImportSources.filter((s) => s.category === cat),
  }));

  return (
    <div className="space-y-8">
      {/* BYOK banner */}
      <div className="bg-primary/5 border border-primary/20 p-3 rounded-lg flex items-center gap-x-3">
        <Info className="h-4 w-4 text-primary flex-shrink-0" />
        <p className="text-sm text-primary font-medium">
          Connect with Node Intelligence to enable auto-parsing and smart
          recommendations from your data sources.
        </p>
      </div>

      <h2 className="text-2xl font-bold">Data Import Hub</h2>

      {/* Hero: text input + file drop */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-xs font-bold text-muted-foreground uppercase">
            Describe your experience
          </label>
          <textarea
            className="w-full min-h-[160px] rounded-lg border border-input bg-background px-4 py-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring"
            placeholder="Paste your experience, skills, or any professional text here..."
          />
        </div>
        <div className="border-2 border-dashed border-border rounded-xl p-8 flex flex-col items-center justify-center text-center hover:border-primary/50 transition-colors cursor-pointer">
          <Upload className="h-10 w-10 text-muted-foreground mb-3" />
          <p className="font-medium">Drop files here or click to browse</p>
          <p className="text-xs text-muted-foreground mt-1">
            PDF, DOCX, PNG, JPG — up to 10MB
          </p>
        </div>
      </div>

      {/* Source grid by category */}
      <div className="space-y-8">
        {grouped.map((g) => (
          <div key={g.category} className="space-y-4">
            <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-wider">
              {g.category}
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {g.sources.map((source) => {
                const Icon = getIcon(source.icon);
                return (
                  <button
                    key={source.id}
                    className={cn(
                      "p-4 rounded-xl border text-left transition-all hover:border-primary/50 hover:shadow-sm",
                      source.connected
                        ? "border-primary/30 bg-primary/5"
                        : "border-border"
                    )}
                  >
                    <Icon className="h-5 w-5 text-muted-foreground mb-2" />
                    <p className="text-xs font-bold truncate">{source.name}</p>
                    {source.connected && (
                      <Badge
                        variant="secondary"
                        className="text-[9px] mt-1 px-1"
                      >
                        Connected
                      </Badge>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Import History */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold">Import History</h3>
        <div className="overflow-hidden rounded-xl border border-border">
          <table className="w-full text-left text-sm">
            <thead className="bg-muted text-muted-foreground font-bold text-[11px] uppercase">
              <tr>
                <th className="px-6 py-3">Source</th>
                <th className="px-6 py-3">File</th>
                <th className="px-6 py-3">Nodes</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border bg-card">
              {mockImportHistory.map((record) => (
                <tr
                  key={record.id}
                  className="hover:bg-muted/50 transition-colors"
                >
                  <td className="px-6 py-4 font-medium">{record.source}</td>
                  <td className="px-6 py-4 text-muted-foreground">
                    {record.fileName}
                  </td>
                  <td className="px-6 py-4">{record.nodesExtracted}</td>
                  <td className="px-6 py-4">
                    <Badge
                      variant={
                        record.status === "completed"
                          ? "secondary"
                          : record.status === "processing"
                            ? "default"
                            : "destructive"
                      }
                      className="text-[10px]"
                    >
                      {record.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">
                    {record.importedAt}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
