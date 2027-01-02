import NoTasksIcon from '@/shared/assets/icons/no-tasks.svg';

export function TasksEmptyState() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-3 text-text-subtle">
      <NoTasksIcon className="h-7.5 w-6.75" aria-hidden />
      <p className="text-caption">No Tasks</p>
    </div>
  );
}
