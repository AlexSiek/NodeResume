"use client";

import { useState } from "react";
import { Globe, Sparkles, Brain, Lock, Lightbulb } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const providers = [
  { id: "openrouter", name: "OpenRouter", subtitle: "Recommended", icon: Globe },
  { id: "openai", name: "OpenAI", subtitle: "Direct Access", icon: Sparkles },
  { id: "google", name: "Google", subtitle: "Gemini AI", icon: Brain },
];

const models = [
  { id: "gemini-flash", label: "google/gemini-2.5-flash-lite", price: "$0.10 / 1M input (Recommended)" },
  { id: "gpt4o-mini", label: "openai/gpt-4o-mini", price: "$0.15 / 1M tokens" },
];

const features = [
  { feature: "Upload & parse resume", without: "Basic", with: "AI-powered" },
  { feature: "Skill graph", without: "Full", with: "Full" },
  { feature: "Job matching", without: "Keyword", with: "Semantic AI" },
  { feature: "Resume generation", without: "Template fill", with: "AI-tailored" },
  { feature: "Cover letter", without: "Requires key", with: "Full" },
  { feature: "AI chat assistant", without: "Requires key", with: "Full" },
];

export function AiProviderTab() {
  const [selectedProvider, setSelectedProvider] = useState("openrouter");
  const [selectedModel, setSelectedModel] = useState("gemini-flash");

  return (
    <section className="space-y-8">
      <header>
        <h2 className="text-2xl font-bold tracking-tight mb-2">
          AI Provider Configuration
        </h2>
        <p className="text-muted-foreground leading-relaxed max-w-2xl text-sm">
          NodeResume uses your own AI API key to power smart features. Without a
          key, basic features still work — AI-powered extraction, resume writing,
          and chat require a connected provider.
        </p>
      </header>

      {/* Provider selector */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {providers.map((p) => (
          <button
            key={p.id}
            onClick={() => setSelectedProvider(p.id)}
            className={cn(
              "p-5 rounded-xl border text-left transition-all",
              selectedProvider === p.id
                ? "border-2 border-primary bg-card shadow-sm"
                : "border-border hover:border-primary/50"
            )}
          >
            <div className="flex items-center justify-between mb-4">
              <div
                className={cn(
                  "w-10 h-10 rounded-lg flex items-center justify-center",
                  selectedProvider === p.id
                    ? "bg-primary/10 text-primary"
                    : "bg-muted text-muted-foreground"
                )}
              >
                <p.icon className="h-5 w-5" />
              </div>
              {selectedProvider === p.id && (
                <div className="h-4 w-4 rounded-full border-4 border-primary bg-card" />
              )}
            </div>
            <h3 className="font-bold">{p.name}</h3>
            <p className="text-xs text-muted-foreground mt-1">{p.subtitle}</p>
          </button>
        ))}
      </div>

      {/* API key input */}
      <div className="bg-muted p-8 rounded-xl space-y-4 border border-border">
        <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
          Your OpenRouter API Key
        </label>
        <div className="flex gap-2">
          <Input
            type="password"
            defaultValue="sk-or-v1-abcdefghijklmnopqrstuv"
            className="flex-1 font-mono"
          />
          <Button>Test Connection</Button>
        </div>
        <div className="flex items-center justify-between text-[11px] mt-1">
          <span className="text-muted-foreground">
            Get your key at openrouter.ai/keys
          </span>
          <span className="flex items-center gap-1 text-success font-medium">
            Connected — last verified 2 min ago
          </span>
        </div>
      </div>

      {/* Model selection */}
      <div className="space-y-4">
        <h4 className="text-sm font-bold">Preferred Model</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {models.map((m) => (
            <button
              key={m.id}
              onClick={() => setSelectedModel(m.id)}
              className={cn(
                "flex items-center justify-between p-4 rounded-xl border text-left transition-all",
                selectedModel === m.id
                  ? "border-2 border-primary bg-primary/5"
                  : "border-border hover:border-primary/50"
              )}
            >
              <div>
                <p className="text-sm font-bold">{m.label}</p>
                <p className="text-xs text-muted-foreground">{m.price}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Cost & Security */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="sm:col-span-2 bg-muted border-l-4 border-success p-6 rounded-xl flex items-start gap-4">
          <div className="w-12 h-12 rounded-full bg-card flex items-center justify-center text-success shadow-sm shrink-0">
            <Lightbulb className="h-5 w-5" />
          </div>
          <div>
            <h4 className="font-bold">Estimated Cost</h4>
            <p className="text-sm text-muted-foreground mt-1">
              Based on typical usage (50 apps/mo):{" "}
              <strong className="text-foreground">~$0.20/mo</strong> with Gemini
              2.5 Flash-Lite. Your key, your billing. NodeResume never sees your
              usage data.
            </p>
          </div>
        </div>
        <div className="bg-muted p-6 rounded-xl flex flex-col items-center justify-center text-center space-y-2 border border-border">
          <Lock className="h-8 w-8 text-muted-foreground" />
          <p className="text-[10px] font-bold uppercase tracking-tighter text-muted-foreground">
            Secure Storage
          </p>
          <p className="text-[10px] text-muted-foreground">
            AES-256 Client-Side Encryption
          </p>
        </div>
      </div>

      {/* Feature availability table */}
      <div className="space-y-4">
        <h4 className="text-sm font-bold">Feature Availability</h4>
        <div className="overflow-hidden rounded-xl border border-border">
          <table className="w-full text-left text-sm">
            <thead className="bg-muted text-muted-foreground font-bold text-[11px] uppercase">
              <tr>
                <th className="px-6 py-3 border-b border-border">Feature</th>
                <th className="px-6 py-3 border-b border-border">
                  Without Key
                </th>
                <th className="px-6 py-3 border-b border-border">With Key</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border bg-card">
              {features.map((f) => (
                <tr
                  key={f.feature}
                  className="hover:bg-muted/50 transition-colors"
                >
                  <td className="px-6 py-4 font-medium">{f.feature}</td>
                  <td className="px-6 py-4 text-muted-foreground">
                    {f.without}
                  </td>
                  <td className="px-6 py-4 text-success font-bold">
                    {f.with}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
