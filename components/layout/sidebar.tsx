"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Network,
  Upload,
  Target,
  FileText,
  Mail,
  ClipboardList,
  BarChart3,
  Settings,
  PanelLeftClose,
  PanelLeft,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Dashboard", href: "/", icon: LayoutDashboard },
  { label: "Skill Graph", href: "/graph", icon: Network },
  { label: "Import Data", href: "/import", icon: Upload },
  { label: "Job Analysis", href: "/jobs", icon: Target },
  { label: "Resume Builder", href: "/resume/draft", icon: FileText },
  { label: "Cover Letter", href: "/cover-letter/draft", icon: Mail },
  { label: "Applications", href: "/applications", icon: ClipboardList },
  { label: "Analytics", href: "/analytics", icon: BarChart3 },
];

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  mobile?: boolean;
}

export function Sidebar({ collapsed, onToggle, mobile }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        "overflow-y-auto bg-[#1F2937] text-white flex-col transition-all duration-200",
        mobile
          ? "flex h-full w-full p-6"
          : cn(
              "hidden md:flex h-full fixed left-0 top-0 z-50",
              collapsed ? "w-16 p-3" : "w-[260px] p-6"
            )
      )}
    >
      {/* Logo */}
      <div className={cn("mb-10", collapsed ? "px-0 text-center" : "px-2")}>
        <h1 className={cn("font-bold tracking-tight", collapsed ? "text-sm" : "text-xl")}>
          {collapsed ? "NR" : "NodeResume"}
        </h1>
      </div>

      {/* Nav */}
      <nav className="flex flex-col gap-y-1 flex-grow">
        {navItems.map((item) => {
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-x-3 p-3 rounded-lg transition-colors text-sm",
                isActive
                  ? "bg-[#1A56DB] text-white font-medium"
                  : "text-gray-400 hover:text-white hover:bg-white/10",
                collapsed && "justify-center"
              )}
              title={collapsed ? item.label : undefined}
            >
              <item.icon className="h-5 w-5 flex-shrink-0" />
              {!collapsed && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="mt-auto pt-6 border-t border-white/10 space-y-1">
        <Link
          href="/settings"
          className={cn(
            "flex items-center gap-x-3 p-3 rounded-lg transition-colors text-sm",
            pathname.startsWith("/settings")
              ? "bg-[#1A56DB] text-white font-medium"
              : "text-gray-400 hover:text-white hover:bg-white/10",
            collapsed && "justify-center"
          )}
          title={collapsed ? "Settings" : undefined}
        >
          <Settings className="h-5 w-5 flex-shrink-0" />
          {!collapsed && <span>Settings</span>}
        </Link>
        <button
          onClick={onToggle}
          className={cn(
            "flex items-center gap-x-3 p-3 rounded-lg transition-colors text-sm text-gray-400 hover:text-white hover:bg-white/10 w-full",
            collapsed && "justify-center"
          )}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? (
            <PanelLeft className="h-5 w-5 flex-shrink-0" />
          ) : (
            <>
              <PanelLeftClose className="h-5 w-5 flex-shrink-0" />
              <span>Collapse</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
}
