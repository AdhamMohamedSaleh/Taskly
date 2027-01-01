import { Skeleton } from '@/shared/ui/skeleton';
import ArrowBreadcrumbIcon from '@/shared/assets/icons/arrow-breadcrumb.svg';

export function EpicCardSkeleton() {
  return (
    <div
      aria-hidden
      className="flex h-full flex-col gap-3 rounded-lg border-l-4 border-sidebar bg-background-alt p-4 shadow-xs"
    >
      <Skeleton className="mb-1 h-5.75 w-16 rounded-xs" />
      <Skeleton className="h-6 w-3/4" />
      <div className="mb-3 flex items-center gap-3">
        <Skeleton className="size-8 shrink-0 rounded-xl sm:size-10" />
        <div className="flex flex-col gap-1">
          <Skeleton className="h-3 w-14" />
          <Skeleton className="h-4 w-28" />
        </div>
      </div>
      <div className="mt-auto flex items-center justify-between gap-4 border-t border-sidebar pt-4">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-4 w-20" />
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
        <div className="hidden items-center gap-2 sm:flex" aria-hidden>
          <Skeleton className="h-3 w-16" />
          <ArrowBreadcrumbIcon className="h-1.5 w-1 text-text-secondary/40" />
          <Skeleton className="h-3 w-20" />
          <ArrowBreadcrumbIcon className="h-1.5 w-1 text-text-secondary/40" />
          <Skeleton className="h-3 w-12" />
        </div>
        <div className="flex items-center justify-between gap-4">
          <Skeleton className="hidden h-9 w-46 sm:block" />
          <div className="flex w-full items-center gap-8 sm:w-auto">
            <Skeleton className="h-12 w-full rounded-lg sm:w-85" />
            <Skeleton className="hidden h-12 w-35 rounded-lg sm:block" />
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
