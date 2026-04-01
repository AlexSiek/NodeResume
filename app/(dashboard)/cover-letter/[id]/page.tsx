"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { mockCoverLetter, mockUser } from "@/lib/mock-data";
import type { Tone, LetterLength, ClosingStyle } from "@/types";

const tones: Tone[] = ["Professional", "Conversational", "Enthusiastic"];
const lengths: LetterLength[] = ["S", "M", "L"];
const closings: ClosingStyle[] = [
  "Sincerely",
  "Best regards",
  "Looking forward",
  "Warm regards",
  "Thank you",
];

export default function CoverLetterPage() {
  const cl = mockCoverLetter;
  const [tone, setTone] = useState<Tone>(cl.tone);
  const [length, setLength] = useState<LetterLength>(cl.length);
  const [closing, setClosing] = useState<ClosingStyle>(cl.closing);

  return (
    <div className="space-y-6">
      {/* Top controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold">{cl.jobTitle}</h2>
          <p className="text-sm text-muted-foreground">{cl.company}</p>
        </div>
        <Badge className="bg-success/10 text-success border-success/20 text-sm font-bold">
          {cl.impactScore}% Impact
        </Badge>
      </div>

      {/* Tone / Length / Closing bar */}
      <div className="flex flex-wrap items-center gap-4 bg-card border border-border rounded-lg p-3">
        <div className="flex gap-1">
          {tones.map((t) => (
            <button
              key={t}
              onClick={() => setTone(t)}
              className={cn(
                "px-3 py-1.5 text-xs font-medium rounded-lg transition-colors",
                tone === t
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted"
              )}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="h-4 w-px bg-border" />
        <div className="flex gap-1">
          {lengths.map((l) => (
            <button
              key={l}
              onClick={() => setLength(l)}
              className={cn(
                "w-8 h-8 text-xs font-bold rounded-lg transition-colors",
                length === l
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted"
              )}
            >
              {l}
            </button>
          ))}
        </div>
        <div className="h-4 w-px bg-border" />
        <select
          value={closing}
          onChange={(e) => setClosing(e.target.value as ClosingStyle)}
          className="text-xs rounded-lg border border-border bg-background px-2 py-1.5"
        >
          {closings.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>

      {/* Split pane */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 min-h-[600px]">
        {/* Editor */}
        <div className="space-y-4">
          {cl.paragraphs.map((p) => (
            <div key={p.id} className="space-y-2">
              <label className="text-xs font-bold text-muted-foreground uppercase">
                {p.section}
              </label>
              <textarea
                className="w-full min-h-[100px] rounded-lg border border-input bg-background px-4 py-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring"
                defaultValue={p.text}
              />
            </div>
          ))}
          {/* AI refinement bar */}
          <div className="flex gap-2">
            <Input
              placeholder="Ask AI to refine... (e.g., 'make the opening more confident')"
              className="flex-1"
            />
            <Button size="sm" className="gap-1">
              <Sparkles className="h-4 w-4" />
              Refine
            </Button>
          </div>
        </div>

        {/* Preview */}
        <div className="bg-white border border-border rounded-lg shadow-sm p-8 text-[13px] leading-relaxed text-gray-800 overflow-y-auto">
          <div className="space-y-1 mb-6">
            <p className="font-bold text-base">{mockUser.name}</p>
            <p className="text-xs text-gray-500">
              {mockUser.email} | {mockUser.phone} | {mockUser.location}
            </p>
          </div>
          <p className="text-xs text-gray-400 mb-6">May 24, 2024</p>
          <p className="mb-1">Dear {cl.hiringManager},</p>
          <div className="space-y-4 mt-4">
            {cl.paragraphs.map((p) => (
              <p key={p.id}>{p.text}</p>
            ))}
          </div>
          <div className="mt-8">
            <p>{closing},</p>
            <p className="font-medium mt-1">{mockUser.name}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
