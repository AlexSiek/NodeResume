"use client";

import { useState } from "react";
import { Progress } from "@/components/ui/progress";
import { StepWelcome } from "@/components/onboarding/step-welcome";
import { StepProfile } from "@/components/onboarding/step-profile";
import { StepExperience } from "@/components/onboarding/step-experience";
import { StepProcessing } from "@/components/onboarding/step-processing";

const stepLabels = ["Welcome", "Profile", "Experience", "Processing"];

export default function OnboardingPage() {
  const [step, setStep] = useState(0);

  const next = () => setStep((s) => Math.min(s + 1, 3));

  return (
    <div className="space-y-8">
      {/* Progress */}
      <div className="space-y-3">
        <div className="flex justify-between text-xs font-medium text-muted-foreground">
          {stepLabels.map((label, i) => (
            <span
              key={label}
              className={i <= step ? "text-primary font-bold" : ""}
            >
              {label}
            </span>
          ))}
        </div>
        <Progress value={((step + 1) / 4) * 100} className="h-2" />
      </div>

      {/* Step content */}
      <div className="bg-card rounded-xl border border-border p-6 md:p-10">
        {step === 0 && <StepWelcome onNext={next} />}
        {step === 1 && <StepProfile onNext={next} />}
        {step === 2 && <StepExperience onNext={next} />}
        {step === 3 && <StepProcessing />}
      </div>
    </div>
  );
}
