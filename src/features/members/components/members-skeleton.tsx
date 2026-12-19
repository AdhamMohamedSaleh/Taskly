import { Skeleton } from '@/shared/ui/skeleton';

export function MembersSkeleton() {
  return (
    <div
      className="flex flex-1 flex-col py-8 sm:gap-4 sm:py-2"
      aria-busy="true"
      aria-label="Loading project members"
    >
      <div className="hidden items-center gap-2 sm:flex">
        <Skeleton className="h-3 w-16" />
        <span className="text-text-subtle">/</span>
        <Skeleton className="h-3 w-24" />
      </div>

      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-2 max-sm:w-full max-sm:items-center">
          <Skeleton className="h-9 w-56 max-w-full sm:h-12 sm:w-64" />
        </div>
        <Skeleton className="hidden h-12 w-40 sm:block" />
      </div>

      <div className="mx-auto mt-3 w-full px-4 sm:mt-6 sm:max-w-[60.9%] sm:overflow-hidden sm:rounded-lg sm:bg-background-alt sm:px-0 sm:shadow-xs 2xl:max-w-[36.65%]">
        <div className="hidden items-center gap-8 bg-highlight-soft/30 px-8 py-4.75 sm:flex">
          <Skeleton className="h-3 w-8" />
          <Skeleton className="h-3 w-24" />
          <Skeleton className="ml-auto h-3 w-24" />
        </div>

        <div className="flex flex-col gap-3 sm:gap-0">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="flex items-center gap-4 rounded-lg border border-sidebar bg-background-alt p-4 sm:gap-6 sm:rounded-none sm:border-0 sm:border-t sm:border-highlight-pale sm:px-8 sm:py-5"
            >
              <Skeleton className="size-12 shrink-0 rounded-xl sm:size-10" />
              <div className="flex min-w-0 flex-col gap-1.5">
                <Skeleton className="h-4 w-28 max-w-full sm:w-48" />
                <Skeleton className="h-3 w-40 max-w-full sm:hidden" />
              </div>
              <Skeleton className="ml-auto h-5 w-16 shrink-0 rounded-xl sm:h-4 sm:w-40 sm:rounded-xs" />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 flex justify-end px-4 sm:hidden">
        <Skeleton className="size-10 rounded-xl" />
      </div>
    </div>
  );
}
