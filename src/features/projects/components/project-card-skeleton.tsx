export function ProjectCardSkeleton() {
    return (
      <div
        className="flex flex-col gap-4 rounded-lg border border-border/20 bg-background-alt p-6 shadow-xs"
        aria-hidden
      >
        <div className="h-32 w-full animate-pulse rounded-md bg-highlight-pale" />
        <div className="h-6 w-[75%] animate-pulse rounded bg-highlight-pale" />
        <div className="h-4 w-1/2 animate-pulse rounded bg-highlight-pale" />
      </div>
    );
  }
  
  export function ProjectListSkeleton() {
    return (
      <div
        className="grid grid-cols-1 gap-6 sm:grid-cols-3"
        aria-busy="true"
        aria-label="Loading projects"
      >
        {Array.from({ length: 6 }).map((_, index) => (
          <ProjectCardSkeleton key={index} />
        ))}
      </div>
    );
  }