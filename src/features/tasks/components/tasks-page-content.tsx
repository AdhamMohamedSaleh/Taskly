'use client';

import { TaskColumn } from '@/features/tasks/components/task-column';
import { TasksEmptyState } from '@/features/tasks/components/tasks-empty-state';
import { TASK_STATUSES } from '@/features/tasks/constants/task-statuses';
import { useActiveProjectName } from '@/features/projects/hooks/use-active-project-name';
import { Breadcrumb } from '@/shared/ui/breadcrumb';
import { Button } from '@/shared/ui/button';
import CreateIcon from '@/shared/assets/icons/create.svg';
import SearchIcon from '@/shared/assets/icons/search.svg';

export function TasksPageContent({ projectId }: { projectId: string }) {
  const projectName = useActiveProjectName(projectId);

  return (
    <div className="flex flex-1 flex-col gap-4 px-4 py-6 sm:gap-6 sm:px-0 sm:py-2">
      <Breadcrumb
        items={[
          { label: 'Projects', href: '/project' },
          { label: projectName ?? 'Project' },
          { label: 'Tasks' },
        ]}
      />

      <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-h1 text-primary-deep">Active Workboard</h1>
          <p className="hidden text-body-md-2 text-text-tertiary sm:block">
            Curating Project {projectName ?? 'Project'}&apos;s production
            pipeline and milestones.
          </p>
        </div>

        <label className="relative block w-full sm:w-85">
          <span className="sr-only">Search tasks</span>
          <SearchIcon
            className="pointer-events-none absolute top-1/2 left-4 h-3 w-3 -translate-y-1/2"
            aria-hidden
          />
          <input
            type="text"
            placeholder="Search tasks..."
            className="h-12 w-full rounded-lg bg-input px-10 text-body-md text-text-primary outline-none placeholder:text-text-muted focus-visible:ring-2 focus-visible:ring-brand"
          />
        </label>
      </div>

      <Button type="button" fullWidth className="gap-2 sm:hidden">
        <CreateIcon className="h-3 w-3" aria-hidden />
        Add New Task
      </Button>

      <div className="flex min-h-80 flex-1 flex-col rounded-lg border border-dashed border-border/30 bg-sidebar/30 p-8 sm:hidden">
        <TasksEmptyState />
      </div>

      <div className="tasks-board-scroll hidden min-h-0 flex-1 gap-6 overflow-x-auto pb-4 sm:flex">
        {TASK_STATUSES.map((status) => (
          <TaskColumn
            key={status.id}
            label={status.label}
            dotClassName={status.dotClassName}
            countClassName={status.countClassName}
          />
        ))}
      </div>
    </div>
  );
}
