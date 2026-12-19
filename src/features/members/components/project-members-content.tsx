'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getProjectMembers } from '@/features/members/services/get-project-members.service';
import type { ProjectMember } from '@/features/members/types/member';
import { MembersList } from '@/features/members/components/members-list';
import { MembersSkeleton } from '@/features/members/components/members-skeleton';
import { useActiveProjectName } from '@/features/projects/hooks/use-active-project-name';
import { Breadcrumb } from '@/shared/ui/breadcrumb';
import { ErrorState } from '@/shared/ui/error-state';
import { Button } from '@/shared/ui/button';
import InviteMemberIcon from '@/shared/assets/icons/invite-member.svg';

type State =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'success'; members: ProjectMember[] };

const ERROR_MESSAGE =
  "We're having trouble retrieving your project members right now. Please try again in a moment.";

export function ProjectMembersContent({ projectId }: { projectId: string }) {
  const router = useRouter();
  const projectName = useActiveProjectName(projectId);
  const [state, setState] = useState<State>({ status: 'loading' });
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let cancelled = false;

    getProjectMembers(projectId)
      .then((members) => {
        if (!cancelled) setState({ status: 'success', members });
      })
      .catch((error) => {
        if (cancelled) return;
        if (
          error instanceof Error &&
          'status' in error &&
          (error as Error & { status?: number }).status === 401
        ) {
          router.replace('/login');
          return;
        }
        setState({ status: 'error' });
      });

    return () => {
      cancelled = true;
    };
  }, [projectId, reloadKey, router]);

  if (state.status === 'loading') {
    return <MembersSkeleton />;
  }

  if (state.status === 'error') {
    return (
      <ErrorState
        message={ERROR_MESSAGE}
        onRetry={() => {
          setState({ status: 'loading' });
          setReloadKey((key) => key + 1);
        }}
      />
    );
  }

  return (
    <div className="flex flex-1 flex-col py-8 sm:gap-4 sm:py-2">
      <Breadcrumb
        items={[
          { label: 'Projects', href: '/project' },
          { label: projectName ?? 'Project' },
          { label: 'Members' },
        ]}
      />

      <div className="flex items-start justify-between gap-4">
        <h1 className="w-full text-center text-h1 text-primary-deep sm:w-auto sm:text-left sm:text-display-md">
          Project Members
        </h1>
        <Button type="button" className="hidden gap-2 px-6 sm:inline-flex">
          <InviteMemberIcon className="h-4 w-4.5" aria-hidden />
          Invite Member
        </Button>
      </div>

      <div className="mt-3 sm:mt-6">
        {state.members.length === 0 ? (
          <p className="px-6 py-10 text-center text-body-md text-text-secondary">
            No members found for this project.
          </p>
        ) : (
          <MembersList members={state.members} />
        )}
      </div>

      <div className="mt-8 flex justify-end px-4 sm:hidden">
        <button
          type="button"
          aria-label="Invite member"
          className="flex cursor-pointer items-center justify-center rounded-xl bg-linear-to-r from-brand to-brand-bright px-2.5 py-3.25 text-surface shadow-md"
        >
          <InviteMemberIcon className="h-3.25 w-4.5" aria-hidden />
        </button>
      </div>
    </div>
  );
}
