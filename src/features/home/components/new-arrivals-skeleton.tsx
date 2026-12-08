import { Skeleton } from "@/components/ui/skeleton";

export function NewArrivalsSkeleton() {
  return (
    <section aria-hidden className="space-y-6">
      <div className="flex items-end justify-between">
        <Skeleton className="h-8 w-44" />
        <Skeleton className="h-4 w-16" />
      </div>
      <div className="flex gap-3 overflow-hidden sm:gap-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="w-[46%] shrink-0 space-y-3 sm:w-1/3 md:w-1/4 lg:w-1/5"
          >
            <Skeleton className="aspect-4/5 w-full rounded-2xl" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/3" />
          </div>
        ))}
      </div>
    </section>
  );
}
