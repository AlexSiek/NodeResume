"use client";

import Link from "next/link";
import { PlusCircle, CloudUpload, Wand2 } from "lucide-react";

export function BottomActionBar() {
  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-30 px-4 w-full max-w-xl hidden md:block">
      <div className="bg-card border border-border p-2 rounded-xl shadow-2xl flex items-center justify-between gap-x-2">
        <Link
          href="/applications"
          className="flex-1 flex items-center justify-center gap-x-2 py-3 px-4 rounded-lg bg-primary text-primary-foreground font-bold text-sm transition-transform active:scale-95"
        >
          <PlusCircle className="h-5 w-5" />
          <span className="hidden sm:inline">New Application</span>
          <span className="sm:hidden">Apply</span>
        </Link>
        <Link
          href="/import"
          className="flex-1 flex items-center justify-center gap-x-2 py-3 px-4 rounded-lg text-muted-foreground hover:bg-muted font-semibold text-sm transition-colors"
        >
          <CloudUpload className="h-5 w-5" />
          <span className="hidden sm:inline">Upload Files</span>
          <span className="sm:hidden">Upload</span>
        </Link>
        <Link
          href="/resume/draft"
          className="flex-1 flex items-center justify-center gap-x-2 py-3 px-4 rounded-lg text-muted-foreground hover:bg-muted font-semibold text-sm transition-colors"
        >
          <Wand2 className="h-5 w-5" />
          <span className="hidden sm:inline">Generate Resume</span>
          <span className="sm:hidden">Resume</span>
        </Link>
      </div>
    </div>
  );
}
