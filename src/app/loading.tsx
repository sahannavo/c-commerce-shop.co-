import { Skeleton } from "@/components/ui/Skeleton";

export default function HomeLoading() {
  return (
    <div>
      {/* Hero Skeleton */}
      <div className="bg-surface-hero">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-14 lg:py-24 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <Skeleton className="h-12 w-4/5" />
            <Skeleton className="h-12 w-3/5" />
            <Skeleton className="h-5 w-full max-w-md" />
            <Skeleton className="h-14 w-48 rounded-full" />
            <div className="flex gap-8 pt-4">
              <Skeleton className="h-14 w-28" />
              <Skeleton className="h-14 w-28" />
              <Skeleton className="h-14 w-28" />
            </div>
          </div>
          <Skeleton className="h-[420px] lg:h-[540px] w-full rounded-3xl" />
        </div>
      </div>

      {/* Product Showcase Skeleton */}
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-16 space-y-10">
        <Skeleton className="h-10 w-64 mx-auto" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="space-y-3">
              <Skeleton className="aspect-square w-full rounded-[20px]" />
              <Skeleton className="h-5 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
              <Skeleton className="h-6 w-1/3" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
