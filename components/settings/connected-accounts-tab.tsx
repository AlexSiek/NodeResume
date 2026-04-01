import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { mockConnectedAccounts } from "@/lib/mock-data";
import {
  GitBranch,
  Link2,
  BookOpen,
  Code,
  MessageSquare,
  BarChart3,
} from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  Github: GitBranch,
  Linkedin: Link2,
  BookOpen,
  Code,
  MessageSquare,
  BarChart: BarChart3,
};

export function ConnectedAccountsTab() {
  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-bold tracking-tight">Connected Accounts</h2>
      <div className="space-y-3">
        {mockConnectedAccounts.map((account) => {
          const Icon = iconMap[account.icon] ?? Code;
          return (
            <div
              key={account.id}
              className="flex items-center justify-between p-4 rounded-xl border border-border bg-card"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                  <Icon className="h-5 w-5 text-muted-foreground" />
                </div>
                <div>
                  <h4 className="font-bold text-sm">{account.name}</h4>
                  {account.lastSync && (
                    <p className="text-xs text-muted-foreground">
                      Last synced {account.lastSync}
                    </p>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-3">
                {account.connected && (
                  <Badge variant="secondary" className="text-[10px]">
                    Connected
                  </Badge>
                )}
                <Button
                  variant={account.connected ? "outline" : "default"}
                  size="sm"
                >
                  {account.connected ? "Disconnect" : "Connect"}
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
