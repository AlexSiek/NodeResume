import { Skeleton } from "@/components/ui/skeleton";

export default function GraphLoading() {
  return (
    <div className="space-y-4">
      <div className="flex gap-6">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-5 w-28" />
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 min-h-[600px]">
        <div className="lg:col-span-2">
          <Skeleton className="h-8 w-full mb-4" />
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-6 w-full mb-2" />
          ))}
        </div>
        <Skeleton className="lg:col-span-7 min-h-[500px] rounded-xl" />
        <Skeleton className="lg:col-span-3 h-64 rounded-xl" />
      </div>
    </div>
  );
}
