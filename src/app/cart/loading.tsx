import { Skeleton } from "@/components/ui/Skeleton";

export default function CartLoading() {
  return (
    <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-8 space-y-6">
      <Skeleton className="h-5 w-32" />
      <Skeleton className="h-10 w-52" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-36 w-full rounded-[20px]" />
          ))}
        </div>
        <div className="lg:col-span-5">
          <Skeleton className="h-[420px] w-full rounded-[20px]" />
        </div>
      </div>
    </div>
  );
}
