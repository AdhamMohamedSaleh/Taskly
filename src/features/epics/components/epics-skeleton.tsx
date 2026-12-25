import { Skeleton } from '@/shared/ui/skeleton';

function EpicCardSkeleton() {
  return (
    <div
      aria-hidden
      className="flex flex-col gap-3 rounded-lg border-l-4 border-sidebar bg-background-alt p-4 shadow-xs"
    >
      <Skeleton className="mb-1 h-6 w-16" />
      <Skeleton className="h-6 w-full" />
      <div className="mb-3 flex items-center gap-3">
        <Skeleton className="size-8 shrink-0 rounded-xl sm:size-10" />
        <Skeleton className="h-4 w-32" />
      </div>
      <div className="flex items-center justify-between gap-4 border-t border-sidebar pt-4">
        <Skeleton className="h-3 w-28" />
        <Skeleton className="h-3 w-16" />
      </div>
    </div>
  );
}

export function EpicsSkeleton() {
  return (
    <div
      className="flex flex-1 flex-col gap-6 p-6 sm:gap-10 sm:px-0 sm:py-2"
      aria-busy="true"
      aria-label="Loading project epics"
    >
      <div className="flex flex-col gap-4">
        <div className="hidden items-center gap-2 sm:flex">
          <Skeleton className="h-3 w-16" />
          <span className="text-text-subtle">/</span>
          <Skeleton className="h-3 w-24" />
        </div>
        <div className="flex items-center justify-between gap-4">
          <Skeleton className="hidden h-9 w-46 sm:block" />
          <div className="flex w-full items-center gap-4 sm:w-auto">
            <Skeleton className="h-12 w-full rounded-lg sm:w-85" />
            <Skeleton className="hidden h-12 w-32 rounded-lg sm:block" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-6">
        {Array.from({ length: 6 }).map((_, index) => (
          <EpicCardSkeleton key={index} />
        ))}
      </div>
    </div>
  );
}