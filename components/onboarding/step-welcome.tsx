import { Button } from "@/components/ui/button";
import { Mail, Globe } from "lucide-react";

export function StepWelcome({ onNext }: { onNext: () => void }) {
  return (
    <div className="text-center space-y-8">
      <div className="space-y-3">
        <h1 className="text-3xl font-bold tracking-tight">
          Welcome to NodeResume
        </h1>
        <p className="text-muted-foreground max-w-md mx-auto">
          Build your professional skill graph and generate ATS-optimised resumes
          tailored to every job you target.
        </p>
      </div>

      <div className="space-y-3 max-w-sm mx-auto">
        <Button className="w-full gap-2" size="lg" onClick={onNext}>
          <Globe className="h-5 w-5" />
          Continue with Google
        </Button>
        <Button
          variant="outline"
          className="w-full gap-2"
          size="lg"
          onClick={onNext}
        >
          <Mail className="h-5 w-5" />
          Continue with Email
        </Button>
      </div>

      <p className="text-xs text-muted-foreground">
        By continuing, you agree to our Terms of Service and Privacy Policy.
      </p>
    </div>
  );
}
