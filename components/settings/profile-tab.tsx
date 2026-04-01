"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { mockUser } from "@/lib/mock-data";

export function ProfileTab() {
  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-bold tracking-tight">Profile</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-xs font-bold text-muted-foreground uppercase">
            Full Name
          </label>
          <Input defaultValue={mockUser.name} />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-bold text-muted-foreground uppercase">
            Email
          </label>
          <Input type="email" defaultValue={mockUser.email} />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-bold text-muted-foreground uppercase">
            Phone
          </label>
          <Input type="tel" defaultValue={mockUser.phone} />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-bold text-muted-foreground uppercase">
            Location
          </label>
          <Input defaultValue={mockUser.location} />
        </div>
      </div>
      <div className="space-y-2">
        <label className="text-xs font-bold text-muted-foreground uppercase">
          Professional Summary
        </label>
        <textarea
          className="w-full min-h-[100px] rounded-lg border border-input bg-background px-4 py-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring"
          defaultValue={mockUser.summary}
        />
      </div>
      <Button>Save Changes</Button>
    </section>
  );
}
