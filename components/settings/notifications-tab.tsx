"use client";

import { Switch } from "@/components/ui/switch";

const notifications = [
  { id: "n1", label: "Application Status Updates", description: "Get notified when application status changes", defaultChecked: true },
  { id: "n2", label: "Interview Reminders", description: "Receive reminders before scheduled interviews", defaultChecked: true },
  { id: "n3", label: "Application Deadline Reminders", description: "Alerts for upcoming application deadlines", defaultChecked: true },
  { id: "n4", label: "Skill Graph Updates", description: "Notifications when new skills are extracted", defaultChecked: false },
  { id: "n5", label: "Weekly Summary", description: "Weekly digest of your application activity", defaultChecked: true },
  { id: "n6", label: "Product Updates", description: "Learn about new features and improvements", defaultChecked: false },
];

export function NotificationsTab() {
  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-bold tracking-tight">Notifications</h2>
      <div className="space-y-1">
        {notifications.map((n) => (
          <div
            key={n.id}
            className="flex items-center justify-between p-4 rounded-lg hover:bg-muted/50 transition-colors"
          >
            <div>
              <h4 className="text-sm font-bold">{n.label}</h4>
              <p className="text-xs text-muted-foreground">{n.description}</p>
            </div>
            <Switch defaultChecked={n.defaultChecked} />
          </div>
        ))}
      </div>
    </section>
  );
}
