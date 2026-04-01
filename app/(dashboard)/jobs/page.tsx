"use client";

import { useState } from "react";
import {
  CheckCircle,
  AlertCircle,
  XCircle,
  Search,
  Link2,
  Briefcase,
  MapPin,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { mockJobAnalysis } from "@/lib/mock-data";

const statusIcon = {
  matched: CheckCircle,
  partial: AlertCircle,
  missing: XCircle,
} as const;

const statusColor = {
  matched: "text-success",
  partial: "text-warning",
  missing: "text-destructive",
} as const;

export default function JobAnalysisPage() {
  const [showResults, setShowResults] = useState(true);
  const job = mockJobAnalysis;

  if (!showResults) {
    return (
      <div className="space-y-8 max-w-2xl mx-auto">
        <h2 className="text-2xl font-bold">Job Analysis</h2>
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-bold text-muted-foreground uppercase">
              Paste Job Description
            </label>
            <textarea
              className="w-full min-h-[200px] rounded-lg border border-input bg-background px-4 py-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring"
              placeholder="Paste the full job description here..."
            />
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground">or</span>
            <div className="relative flex-1">
              <Link2 className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Paste job URL" className="pl-10" />
            </div>
          </div>
          <Button className="w-full" onClick={() => setShowResults(true)}>
            Analyze Match
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Job Analysis</h2>
        <Button variant="outline" onClick={() => setShowResults(false)}>
          New Analysis
        </Button>
      </div>

      {/* Job header */}
      <div className="bg-card rounded-xl border border-border p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold">{job.title}</h3>
            <p className="text-muted-foreground">{job.company}</p>
            <div className="flex flex-wrap gap-2 mt-3">
              <Badge variant="secondary" className="gap-1">
                <Briefcase className="h-3 w-3" />
                {job.jobType}
              </Badge>
              <Badge variant="secondary" className="gap-1">
                <MapPin className="h-3 w-3" />
                {job.location}
              </Badge>
              <Badge variant="secondary" className="gap-1">
                <Clock className="h-3 w-3" />
                {job.posted}
              </Badge>
            </div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-black text-primary">
              {job.matchScore}%
            </div>
            <p className="text-xs text-muted-foreground font-medium">
              Match Score
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Requirements */}
        <div className="lg:col-span-7 space-y-6">
          <h4 className="text-lg font-bold">Requirements Analysis</h4>
          <div className="space-y-3">
            {job.requirements.map((req) => {
              const Icon = statusIcon[req.status];
              return (
                <div
                  key={req.id}
                  className="flex items-start gap-3 p-4 rounded-lg border border-border bg-card"
                >
                  <Icon
                    className={cn("h-5 w-5 mt-0.5 flex-shrink-0", statusColor[req.status])}
                  />
                  <div>
                    <p className="font-bold text-sm">{req.label}</p>
                    {req.detail && (
                      <p className="text-xs text-muted-foreground mt-1">
                        {req.detail}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Match breakdown */}
          <div className="space-y-4">
            <h4 className="text-lg font-bold">Match Breakdown</h4>
            {job.matchBreakdown.map((m) => (
              <div key={m.category} className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span>{m.category}</span>
                  <span className="font-bold">{m.score}%</span>
                </div>
                <Progress value={m.score} className="h-2" />
              </div>
            ))}
          </div>
        </div>

        {/* Right panel */}
        <div className="lg:col-span-5 space-y-6">
          {/* Strongest matches */}
          <div className="bg-card rounded-xl border border-border p-6">
            <h4 className="font-bold mb-4">Strongest Matches</h4>
            <div className="flex flex-wrap gap-2">
              {job.strongestMatches.map((skill) => (
                <Badge key={skill} className="bg-success/10 text-success border-success/20">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>

          {/* Critical gaps */}
          <div className="bg-card rounded-xl border border-destructive/20 p-6">
            <h4 className="font-bold mb-4 text-destructive">Critical Gaps</h4>
            <div className="space-y-3">
              {job.criticalGaps.map((gap) => (
                <div key={gap.skill}>
                  <p className="text-sm font-bold">{gap.skill}</p>
                  <p className="text-xs text-muted-foreground">{gap.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Strategy */}
          <div className="bg-primary/5 border border-primary/20 rounded-xl p-6">
            <h4 className="font-bold mb-2">Recommended Strategy</h4>
            <p className="text-sm text-muted-foreground">{job.strategy}</p>
          </div>

          <div className="space-y-2">
            <Button className="w-full">Generate Tailored Resume</Button>
            <Button variant="outline" className="w-full">
              Generate Cover Letter
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
