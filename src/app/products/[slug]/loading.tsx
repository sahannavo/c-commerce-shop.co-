import { Skeleton } from "@/components/ui/Skeleton";

export default function ProductLoading() {
  return (
    <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-8 space-y-10">
      <Skeleton className="h-5 w-56" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
        <div className="lg:col-span-6 flex flex-col-reverse sm:flex-row gap-4">
          <div className="grid grid-cols-3 sm:grid-cols-1 gap-3 sm:w-[152px]">
            <Skeleton className="aspect-square sm:h-[167px] rounded-[20px]" />
            <Skeleton className="aspect-square sm:h-[167px] rounded-[20px]" />
            <Skeleton className="aspect-square sm:h-[167px] rounded-[20px]" />
          </div>
          <Skeleton className="flex-1 aspect-[4/4.4] sm:min-h-[530px] rounded-[20px]" />
        </div>

        <div className="lg:col-span-6 space-y-6">
          <Skeleton className="h-10 w-4/5" />
          <Skeleton className="h-5 w-36" />
          <Skeleton className="h-8 w-44" />
          <Skeleton className="h-16 w-full" />
          <Skeleton className="h-10 w-40" />
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-14 w-full rounded-full" />
        </div>
      </div>
    </div>
  );
}
