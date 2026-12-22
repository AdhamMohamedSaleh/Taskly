import { cn } from '../utils/cn';

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        'animate-pulse rounded-xs bg-linear-to-r from-highlight-pale via-sidebar to-highlight-pale',
        className,
      )}
    />
  );
}
