import { Upload, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

export function StepExperience({ onNext }: { onNext: () => void }) {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold">Add your experience</h2>
        <p className="text-muted-foreground text-sm">
          Upload documents or describe your background — we&apos;ll extract
          skills automatically.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-lg mx-auto">
        {/* Upload zone */}
        <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
          <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-3" />
          <p className="text-sm font-medium">Upload Resume</p>
          <p className="text-xs text-muted-foreground mt-1">
            PDF, DOCX, PNG, JPG
          </p>
        </div>

        {/* LinkedIn PDF */}
        <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
          <FileText className="h-8 w-8 text-muted-foreground mx-auto mb-3" />
          <p className="text-sm font-medium">LinkedIn PDF Export</p>
          <p className="text-xs text-muted-foreground mt-1">
            Download from LinkedIn
          </p>
        </div>
      </div>

      <div className="max-w-lg mx-auto space-y-2">
        <label className="text-xs font-bold text-muted-foreground uppercase">
          Or describe your experience
        </label>
        <textarea
          className="w-full min-h-[100px] rounded-lg border border-input bg-background px-4 py-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring"
          placeholder="I'm a junior CS student at Stanford with internship experience at Shopee building microservices in Go..."
        />
      </div>

      <div className="flex justify-center">
        <Button onClick={onNext}>Build My Skill Graph</Button>
      </div>
    </div>
  );
}
