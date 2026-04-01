import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function StepProfile({ onNext }: { onNext: () => void }) {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold">Tell us about yourself</h2>
        <p className="text-muted-foreground text-sm">
          This helps us personalize your experience.
        </p>
      </div>

      <div className="space-y-4 max-w-md mx-auto">
        <div className="space-y-2">
          <label className="text-xs font-bold text-muted-foreground uppercase">
            Full Name
          </label>
          <Input placeholder="e.g., Alex Chen" />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-bold text-muted-foreground uppercase">
            Target Roles
          </label>
          <Input placeholder="e.g., Software Engineer, Data Scientist" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-xs font-bold text-muted-foreground uppercase">
              Job Type
            </label>
            <select className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm">
              <option>Full-Time</option>
              <option>Part-Time</option>
              <option>Internship</option>
              <option>Contract</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-muted-foreground uppercase">
              Location
            </label>
            <Input placeholder="e.g., Remote, NYC" />
          </div>
        </div>
        <Button className="w-full" onClick={onNext}>
          Continue
        </Button>
      </div>
    </div>
  );
}
