import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

function StatCardSkeleton() {
  return (
    <Card className="p-2.5 sm:p-3 lg:p-4">
      <div className="flex items-start justify-between gap-2 sm:gap-3">
        <div className="min-w-0 flex-1 space-y-2">
          <Skeleton className="h-3 w-20 sm:h-3.5 sm:w-24" />
          <Skeleton className="h-5 w-14 sm:h-6 sm:w-16 lg:h-7 lg:w-20" />
        </div>
        <Skeleton className="h-7 w-7 shrink-0 rounded-lg sm:h-8 sm:w-8 lg:h-9 lg:w-9" />
      </div>
      <div className="mt-1.5 flex items-center gap-1.5 sm:mt-2">
        <Skeleton className="h-3 w-12 sm:h-3.5 sm:w-14" />
        <Skeleton className="h-3 w-16 sm:h-3.5 sm:w-20" />
      </div>
    </Card>
  );
}

function FunnelSkeleton() {
  return (
    <Card className="overflow-hidden">
      <CardHeader>
        <Skeleton className="h-4 w-28 sm:h-5 sm:w-32" />
      </CardHeader>
      <CardContent>
        <div className="space-y-3 sm:space-y-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="space-y-1.5 sm:space-y-2">
              <div className="flex items-center justify-between">
                <Skeleton className="h-3 w-20 sm:h-4 sm:w-24" />
                <div className="flex items-center gap-2 sm:gap-3">
                  <Skeleton className="h-3 w-8 sm:h-4 sm:w-10" />
                  <Skeleton className="h-3 w-6 sm:h-4 sm:w-8" />
                </div>
              </div>
              <Skeleton className="h-2 w-full rounded-full" />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function TopRolesSkeleton() {
  return (
    <Card className="overflow-hidden">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 px-3 sm:px-4 pt-3 sm:pt-4">
        <Skeleton className="h-4 w-36 sm:h-5 sm:w-44" />
      </CardHeader>
      <CardContent className="px-3 pb-3 sm:px-4 sm:pb-4">
        <div className="space-y-1.5 sm:space-y-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className="flex flex-col gap-2 rounded-md px-2 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:py-1.5"
            >
              <div className="min-w-0 flex-1">
                <Skeleton className="h-3 w-32 sm:h-4 sm:w-40" />
                <Skeleton className="mt-1.5 h-1.5 w-full rounded-full sm:mt-2" />
              </div>
              <div className="flex shrink-0 items-center gap-3">
                <div className="flex flex-col items-center gap-1">
                  <Skeleton className="h-2.5 w-12 sm:h-3 sm:w-14" />
                  <Skeleton className="h-3 w-6 sm:h-3.5 sm:w-8" />
                </div>
                <div className="flex flex-col items-center gap-1">
                  <Skeleton className="h-2.5 w-14 sm:h-3 sm:w-16" />
                  <Skeleton className="h-3 w-5 sm:h-3.5 sm:w-6" />
                </div>
                <div className="flex flex-col items-center gap-1">
                  <Skeleton className="h-2.5 w-10 sm:h-3 sm:w-12" />
                  <Skeleton className="h-3 w-4 sm:h-3.5 sm:w-5" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function ChartSkeleton() {
  return (
    <Card>
      <CardHeader>
        <Skeleton className="h-4 w-32 sm:h-5 sm:w-36" />
      </CardHeader>
      <CardContent>
        <div className="relative h-55 sm:h-70 md:h-75">
          <div className="flex h-full items-end justify-between gap-1 px-2 pb-6">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="flex flex-1 flex-col items-center gap-1">
                <Skeleton
                  className="w-full rounded-t-sm"
                  style={{ height: `${20 + Math.sin(i * 0.8) * 15 + (i % 3) * 3}%` }}
                />
              </div>
            ))}
          </div>
          <div className="absolute bottom-0 left-0 right-0 flex justify-between px-2">
            {Array.from({ length: 12 }).map((_, i) => (
              <Skeleton key={i} className="h-2.5 w-6 sm:h-3 sm:w-8" />
            ))}
          </div>
        </div>
        <div className="mt-3 flex flex-wrap justify-center gap-3 sm:mt-4 sm:gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex items-center gap-2">
              <Skeleton className="h-3 w-3 rounded-full" />
              <Skeleton className="h-3 w-16 sm:h-3.5 sm:w-20" />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function FiltersSkeleton() {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-wrap gap-2">
        <Skeleton className="h-9 w-28 rounded-lg sm:h-10 sm:w-32" />
        <Skeleton className="h-9 w-28 rounded-lg sm:h-10 sm:w-32" />
        <Skeleton className="h-9 w-32 rounded-lg sm:h-10 sm:w-36" />
      </div>
    </div>
  );
}

export function AnalyticsLoading() {
  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="space-y-1">
        <Skeleton className="h-6 w-28 sm:h-7 sm:w-32 lg:h-8 lg:w-36" />
        <Skeleton className="h-3.5 w-48 sm:h-4 sm:w-56" />
      </div>

      <FiltersSkeleton />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <StatCardSkeleton key={i} />
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
        <FunnelSkeleton />
        <TopRolesSkeleton />
      </div>

      <ChartSkeleton />
    </div>
  );
}
