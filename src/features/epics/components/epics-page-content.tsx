'use client';

import Link from 'next/link';
import { EpicCard } from '@/features/epics/components/epic-card';
import { EpicsEmptyState } from '@/features/epics/components/epics-empty-state';
import { EpicsSkeleton } from '@/features/epics/components/epics-skeleton';
import { useProjectEpics } from '@/features/epics/hooks/use-project-epics';
import { useProjectMembers } from '@/features/members/hooks/use-project-members';
import { useActiveProjectName } from '@/features/projects/hooks/use-active-project-name';
import { Breadcrumb } from '@/shared/ui/breadcrumb';
import { ButtonLink } from '@/shared/ui/button-link';
import { ErrorState } from '@/shared/ui/error-state';
import { Pagination } from '@/shared/ui/pagination';
import CreateIcon from '@/shared/assets/icons/create.svg';
import SearchIcon from '@/shared/assets/icons/search.svg';

const ERROR_MESSAGE =
  "We're having trouble retrieving your project epics right now. Please try again in a moment.";

export function EpicsPageContent({ projectId }: { projectId: string }) {
  const projectName = useActiveProjectName(projectId);
  const { state, reload } = useProjectEpics(projectId);
  const { state: membersState } = useProjectMembers(projectId);

  const memberNames = new Map(
    membersState.status === 'success'
      ? membersState.members.map((member) => [
          member.user_id,
          member.name?.trim() || member.email || 'Unknown member',
        ])
      : [],
  );

  if (state.status === 'loading' || membersState.status === 'loading') {
    return <EpicsSkeleton />;
  }

  if (state.status === 'error') {
    return <ErrorState message={ERROR_MESSAGE} onRetry={reload} />;
  }

  if (state.epics.length === 0) {
    return <EpicsEmptyState projectId={projectId} />;
  }

  const newEpicHref = `/project/${projectId}/epics/new`;

  return (
    <div className="relative flex flex-1 flex-col gap-6 p-6 sm:gap-10 sm:px-0 sm:py-2">
      <div className="flex flex-col gap-4">
        <Breadcrumb
          items={[
            { label: 'Projects', href: '/project' },
            { label: projectName ?? 'Project' },
            { label: 'Epics' },
          ]}
        />

        <div className="flex items-center justify-between gap-4">
          <h1 className="hidden text-h1 text-primary-deep sm:block">
            Project Epics
          </h1>

          <div className="flex w-full items-center gap-8 sm:w-auto">
            <label className="relative block w-full sm:w-85">
              <span className="sr-only">Search epics</span>
              <SearchIcon
                className="pointer-events-none absolute top-1/2 left-4 h-3 w-3 -translate-y-1/2"
                aria-hidden
              />
              <input
                type="search"
                placeholder="Search epics..."
                className="h-12 w-full rounded-lg bg-input px-10 text-body-md text-text-primary outline-none placeholder:text-text-muted focus-visible:ring-2 focus-visible:ring-brand"
              />
            </label>

            <ButtonLink
              href={newEpicHref}
              variant="primary"
              className="hidden shrink-0 gap-2 px-6 sm:inline-flex"
            >
              <CreateIcon className="h-3 w-3" aria-hidden />
              New Epic
            </ButtonLink>
          </div>
        </div>
      </div>

      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-6">
        {state.epics.map((epic) => (
          <li key={epic.id}>
            <EpicCard
              epic={epic}
              assigneeName={
                epic.assignee_id
                  ? (memberNames.get(epic.assignee_id) ?? 'Unknown member')
                  : null
              }
              creatorName={
                (epic.created_by && memberNames.get(epic.created_by)) ||
                'Unknown'
              }
            />
          </li>
        ))}
      </ul>

      <Pagination
        currentPage={1}
        totalPages={15}
        getPageHref={() => `/project/${projectId}/epics`}
        className="hidden sm:mt-10 sm:flex"
      />

      <Link
        href={newEpicHref}
        className="fixed right-4 bottom-20 z-30 flex h-14 w-14 items-center justify-center rounded-xl bg-linear-to-r from-brand to-brand-bright shadow-md sm:hidden"
        aria-label="Create new epic"
      >
        <CreateIcon className="h-3.5 w-3.5" aria-hidden />
      </Link>
    </div>
  );
}
