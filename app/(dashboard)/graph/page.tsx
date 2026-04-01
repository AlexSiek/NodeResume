"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import {
  ZoomIn,
  ZoomOut,
  Maximize2,
  LocateFixed,
  Search,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
  mockSkillNodes,
  mockSkillEdges,
  mockSkillGraphStats,
} from "@/lib/mock-data";
import type { SkillNode, SkillNodeType } from "@/types";

const typeColors: Record<SkillNodeType, string> = {
  technical: "#1A56DB",
  soft: "#10B981",
  experience: "#F59E0B",
  education: "#8B5CF6",
  project: "#EF4444",
  certification: "#06B6D4",
  language: "#EC4899",
  interest: "#6B7280",
};

const typeLabels: Record<SkillNodeType, string> = {
  technical: "Technical",
  soft: "Soft Skills",
  experience: "Experience",
  education: "Education",
  project: "Projects",
  certification: "Certifications",
  language: "Languages",
  interest: "Interests",
};

export default function SkillGraphPage() {
  const cyRef = useRef<HTMLDivElement>(null);
  const cyInstance = useRef<import("cytoscape").Core | null>(null);
  const [selected, setSelected] = useState<SkillNode | null>(null);
  const [filters, setFilters] = useState<Set<SkillNodeType>>(
    new Set(Object.keys(typeColors) as SkillNodeType[])
  );

  const initCytoscape = useCallback(async () => {
    if (!cyRef.current) return;
    const cytoscape = (await import("cytoscape")).default;

    const filteredNodes = mockSkillNodes.filter((n) => filters.has(n.type));
    const filteredNodeIds = new Set(filteredNodes.map((n) => n.id));
    const filteredEdges = mockSkillEdges.filter(
      (e) => filteredNodeIds.has(e.sourceId) && filteredNodeIds.has(e.targetId)
    );

    if (cyInstance.current) {
      cyInstance.current.destroy();
    }

    const cy = cytoscape({
      container: cyRef.current,
      elements: [
        ...filteredNodes.map((n) => ({
          data: {
            id: n.id,
            label: n.label,
            type: n.type,
            proficiency: n.proficiency,
          },
        })),
        ...filteredEdges.map((e) => ({
          data: {
            id: e.id,
            source: e.sourceId,
            target: e.targetId,
          },
        })),
      ],
      style: [
        {
          selector: "node",
          style: {
            label: "data(label)",
            "background-color": (ele: { data: (key: string) => SkillNodeType }) =>
              typeColors[ele.data("type")] || "#6B7280",
            width: (ele: { data: (key: string) => number }) =>
              20 + (ele.data("proficiency") / 100) * 30,
            height: (ele: { data: (key: string) => number }) =>
              20 + (ele.data("proficiency") / 100) * 30,
            "font-size": "10px",
            "text-valign": "bottom" as const,
            "text-margin-y": 5,
            color: "#6B7280",
            "text-outline-color": "#FFFFFF",
            "text-outline-width": 2,
          } as Record<string, unknown>,
        },
        {
          selector: "node:selected",
          style: {
            "border-width": 3,
            "border-color": "#1A56DB",
          },
        },
        {
          selector: "edge",
          style: {
            width: 1.5,
            "line-color": "#D1D5DB",
            "curve-style": "bezier" as const,
            "target-arrow-shape": "none",
          } as Record<string, unknown>,
        },
      ] as unknown as cytoscape.StylesheetCSS[],
      layout: {
        name: "cose",
        padding: 40,
        nodeRepulsion: () => 8000,
        idealEdgeLength: () => 80,
        animate: false,
      } as unknown as cytoscape.LayoutOptions,
    });

    cy.on("tap", "node", (e) => {
      const nodeId = e.target.id();
      const node = mockSkillNodes.find((n) => n.id === nodeId);
      if (node) setSelected(node);
    });

    cy.on("tap", (e) => {
      if (e.target === cy) setSelected(null);
    });

    cyInstance.current = cy;
  }, [filters]);

  useEffect(() => {
    initCytoscape();
    return () => {
      if (cyInstance.current) cyInstance.current.destroy();
    };
  }, [initCytoscape]);

  const toggleFilter = (type: SkillNodeType) => {
    setFilters((f) => {
      const next = new Set(f);
      if (next.has(type)) next.delete(type);
      else next.add(type);
      return next;
    });
  };

  return (
    <div className="space-y-4">
      {/* Stats bar */}
      <div className="flex flex-wrap gap-6 text-sm">
        <div>
          <span className="text-muted-foreground">Nodes</span>
          <span className="font-bold ml-2">
            {mockSkillGraphStats.totalNodes}
          </span>
        </div>
        <div>
          <span className="text-muted-foreground">Connections</span>
          <span className="font-bold ml-2">
            {mockSkillGraphStats.connections}
          </span>
        </div>
        <div>
          <span className="text-muted-foreground">Categories</span>
          <span className="font-bold ml-2">
            {mockSkillGraphStats.categories}
          </span>
        </div>
        <div>
          <span className="text-muted-foreground">Updated</span>
          <span className="font-bold ml-2">
            {mockSkillGraphStats.lastUpdated}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 min-h-[600px]">
        {/* Filter panel */}
        <div className="lg:col-span-2 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search..." className="pl-10 text-xs" />
          </div>
          <div className="space-y-1">
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-2">
              Node Types
            </p>
            {(Object.keys(typeColors) as SkillNodeType[]).map((type) => (
              <label
                key={type}
                className="flex items-center gap-2 py-1 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={filters.has(type)}
                  onChange={() => toggleFilter(type)}
                  className="rounded"
                />
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: typeColors[type] }}
                />
                <span className="text-xs">{typeLabels[type]}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Canvas */}
        <div className="lg:col-span-7 relative bg-card border border-border rounded-xl overflow-hidden">
          <div ref={cyRef} className="w-full h-full min-h-[500px]" />
          {/* Mini controls */}
          <div className="absolute bottom-4 right-4 flex gap-1">
            <button
              onClick={() => cyInstance.current?.zoom(cyInstance.current.zoom() * 1.2)}
              className="p-2 bg-card border border-border rounded-lg shadow-sm hover:bg-muted"
            >
              <ZoomIn className="h-4 w-4" />
            </button>
            <button
              onClick={() => cyInstance.current?.zoom(cyInstance.current.zoom() * 0.8)}
              className="p-2 bg-card border border-border rounded-lg shadow-sm hover:bg-muted"
            >
              <ZoomOut className="h-4 w-4" />
            </button>
            <button
              onClick={() => cyInstance.current?.fit(undefined, 40)}
              className="p-2 bg-card border border-border rounded-lg shadow-sm hover:bg-muted"
            >
              <LocateFixed className="h-4 w-4" />
            </button>
          </div>

          {/* Legend */}
          <div className="absolute top-4 left-4 bg-card/90 backdrop-blur-sm border border-border rounded-lg p-3">
            <p className="text-[10px] font-bold text-muted-foreground uppercase mb-2">
              Legend
            </p>
            <div className="space-y-1">
              {(Object.keys(typeColors) as SkillNodeType[])
                .filter((t) => filters.has(t))
                .slice(0, 5)
                .map((type) => (
                  <div key={type} className="flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: typeColors[type] }}
                    />
                    <span className="text-[10px]">{typeLabels[type]}</span>
                  </div>
                ))}
            </div>
          </div>
        </div>

        {/* Detail panel */}
        <div className="lg:col-span-3">
          {selected ? (
            <div className="bg-card border border-border rounded-xl p-6 space-y-4">
              <div>
                <h3 className="text-lg font-bold">{selected.label}</h3>
                <Badge
                  style={{ backgroundColor: typeColors[selected.type] + "20", color: typeColors[selected.type] }}
                  className="text-[10px] mt-1"
                >
                  {typeLabels[selected.type]}
                </Badge>
              </div>

              <div className="space-y-3">
                <div>
                  <p className="text-xs text-muted-foreground">Proficiency</p>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${selected.proficiency}%`,
                          backgroundColor: typeColors[selected.type],
                        }}
                      />
                    </div>
                    <span className="text-xs font-bold">
                      {selected.proficiency}%
                    </span>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Source</p>
                  <p className="text-sm font-medium">{selected.source}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Connections</p>
                  <div className="mt-1 flex flex-wrap gap-1">
                    {mockSkillEdges
                      .filter(
                        (e) =>
                          e.sourceId === selected.id ||
                          e.targetId === selected.id
                      )
                      .map((e) => {
                        const otherId =
                          e.sourceId === selected.id
                            ? e.targetId
                            : e.sourceId;
                        const other = mockSkillNodes.find(
                          (n) => n.id === otherId
                        );
                        return other ? (
                          <Badge
                            key={e.id}
                            variant="secondary"
                            className="text-[10px] cursor-pointer"
                            onClick={() => setSelected(other)}
                          >
                            {other.label}
                          </Badge>
                        ) : null;
                      })}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-card border border-border rounded-xl p-6 text-center text-muted-foreground">
              <p className="text-sm">Click a node to see details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
