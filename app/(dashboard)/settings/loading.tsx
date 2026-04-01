import { Skeleton } from "@/components/ui/skeleton";

export default function SettingsLoading() {
  return (
    <div className="flex gap-0 -mx-4 md:-mx-8 -mt-4 md:-mt-8 min-h-[calc(100vh-4rem)]">
      <div className="hidden md:block w-[220px] bg-muted/50 border-r border-border p-6">
        {Array.from({ length: 8 }).map((_, i) => (
          <Skeleton key={i} className="h-8 w-full mb-2" />
        ))}
      </div>
      <div className="flex-1 p-12 max-w-4xl space-y-8">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-40 w-full rounded-xl" />
        <Skeleton className="h-60 w-full rounded-xl" />
      </div>
    </div>
  );
}
