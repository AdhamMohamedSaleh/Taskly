import { TasksEmptyState } from '@/features/tasks/components/tasks-empty-state';
import PlusIcon from '@/shared/assets/icons/plus.svg';

type TaskColumnProps = {
  label: string;
  dotClassName: string;
  countClassName: string;
};

export function TaskColumn({
  label,
  dotClassName,
  countClassName,
}: TaskColumnProps) {
  return (
    <section className="flex w-72 shrink-0 flex-col gap-3">
      <header className="flex items-center gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <span
            className={`size-2 shrink-0 rounded-full ${dotClassName}`}
            aria-hidden
          />
          <h2 className="truncate text-caption text-text-tertiary">{label}</h2>
        </div>
        <span
          className={`inline-flex size-5 items-center justify-center rounded-xs text-micro ${countClassName}`}
        >
          0
        </span>
      </header>

      <button
        type="button"
        className="flex h-13 w-full cursor-pointer items-center justify-center gap-5 rounded-lg border-2 border-dashed border-border/30 text-label-md-2 text-text-secondary/60 sm:mt-1"
      >
        <PlusIcon
          className="mb-0.5 size-3.75 text-text-secondary/60"
          aria-hidden
        />
        Add New Task
      </button>

      <div className="flex min-h-0 flex-1 flex-col rounded-lg border border-dashed border-border/30 bg-sidebar/30 p-8">
        <TasksEmptyState />
      </div>
    </section>
  );
}
