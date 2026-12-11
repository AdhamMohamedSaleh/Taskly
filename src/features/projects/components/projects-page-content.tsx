'use client';

import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getProjects } from '@/features/projects/services/get-project.service';
import type { Project } from '@/features/projects/types/project';
import { ProjectListSkeleton } from '@/features/projects/components/project-card-skeleton';
import { ProjectsEmptyState } from '@/features/projects/components/projects-empty-state';
import { ButtonLink } from '@/shared/ui/button-link';

type Status = 'loading' | 'success' | 'empty' | 'error';

export function ProjectsPageContent() {
  const router = useRouter();
  const [status, setStatus] = useState<Status>('loading');
  const [projects, setProjects] = useState<Project[]>([]);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const loadProjects = useCallback(async () => {
    setStatus('loading');
    setErrorMessage(null);

    try {
      const data = await getProjects();
      setProjects(data);
      setStatus(data.length === 0 ? 'empty' : 'success');
    } catch (error) {
      if (
        error instanceof Error &&
        'status' in error &&
        (error as Error & { status?: number }).status === 401
      ) {
        router.replace('/login');
        return;
      }

      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'Unable to load projects. Please try again.',
      );
      setStatus('error');
    }
  }, [router]);

  useEffect(() => {
    void loadProjects();
  }, [loadProjects]);

  if (status === 'loading') {
    return (
      <div className="flex flex-1 flex-col gap-8 px-4 py-6 sm:px-0">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h1 className="text-display-md text-primary-deep">Projects</h1>
            <p className="text-body-md-2 text-text-secondary">
              Manage and curate your projects.
            </p>
          </div>
          <div className="hidden h-10 w-52.25 animate-pulse rounded-lg bg-highlight-pale sm:block" />
        </div>
        <ProjectListSkeleton />
      </div>
    );
  }

  if (status === 'empty') {
    return <ProjectsEmptyState />;
  }

  if (status === 'error') {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-6 px-6 py-16 text-center">
        <h1 className="text-h2 text-primary-deep">Something went wrong</h1>
        <p className="max-w-md text-body-md-2 text-text-secondary">
          We&apos;re having trouble retrieving your projects right now. Please
          try again in a moment.
        </p>
        <p className="text-body-sm text-error">{errorMessage}</p>
        <button
          type="button"
          onClick={() => void loadProjects()}
          className="inline-flex cursor-pointer items-center justify-center rounded-lg bg-linear-to-r from-brand to-brand-bright px-6 py-3 text-body-lg text-surface shadow-sm"
        >
          Retry Connection
        </button>
      </div>
    );
  }

  // Temporary success shell — cards come in the next step
  return (
    <div className="flex flex-1 flex-col gap-8 px-4 py-6 sm:px-0">
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-display-md text-primary-deep">Projects</h1>
          <p className="text-body-md-2 text-text-secondary">
            Manage and curate your projects.
          </p>
        </div>
        <ButtonLink
          href="/project/add"
          variant="primary"
          className="hidden px-6 sm:inline-flex"
        >
          Create New Project
        </ButtonLink>
      </div>
      <p className="text-body-md text-text-slate">
        Loaded {projects.length} project{projects.length === 1 ? '' : 's'}.
      </p>
    </div>
  );
}