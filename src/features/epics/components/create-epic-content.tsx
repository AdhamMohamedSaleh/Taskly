'use client';

import { CreateEpicForm } from '@/features/epics/components/create-epic-form';
import { useActiveProjectName } from '@/features/projects/hooks/use-active-project-name';
import { Breadcrumb } from '@/shared/ui/breadcrumb';

type CreateEpicContentProps = {
  projectId: string;
};

export function CreateEpicContent({ projectId }: CreateEpicContentProps) {
  const projectName = useActiveProjectName(projectId);

  return (
    <div className="mx-auto flex w-full flex-1 flex-col gap-8 max-sm:px-6 max-sm:py-8 sm:max-w-[69.7%] sm:py-2 2xl:max-w-[42.15%]">
      <Breadcrumb
        items={[
          { label: 'Projects', href: '/project' },
          { label: projectName ?? 'Project' },
          { label: 'Epics', href: `/project/${projectId}/epics` },
          { label: 'New Epic' },
        ]}
      />

      <div className="flex flex-col gap-2">
        <h1 className="text-h2 text-primary-deep sm:text-display-md">
          Create New Epic
        </h1>
        <p className="mt-2 text-body-lg text-text-secondary sm:mt-0 sm:max-w-120">
          Define a major project phase or high-level milestone to group related
          tasks and track architectural progress.
        </p>
      </div>

      <div className="mt-2 sm:mt-4">
        <CreateEpicForm projectId={projectId} />
      </div>
    </div>
  );
}
