"use client";

import { useState } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { MobileNav } from "@/components/layout/mobile-nav";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Desktop sidebar */}
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />

      {/* Mobile sidebar in sheet */}
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="left" className="p-0 w-[260px] bg-[#1F2937] border-none">
          <Sidebar collapsed={false} onToggle={() => setMobileOpen(false)} mobile />
        </SheetContent>
      </Sheet>

      {/* Main content area */}
      <main
        className={cn(
          "min-h-screen pb-20 md:pb-0 transition-all duration-200",
          collapsed ? "md:ml-16" : "md:ml-[260px]"
        )}
      >
        <Topbar onMobileMenuOpen={() => setMobileOpen(true)} />
        <div className="p-4 md:p-8 max-w-7xl mx-auto">{children}</div>
      </main>

      {/* Mobile bottom nav */}
      <MobileNav />
    </>
  );
}
