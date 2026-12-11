'use client';

import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getProjects } from '@/features/projects/services/get-project.service';
import type { Project } from '@/features/projects/types/project';
import { ProjectListSkeleton } from '@/features/projects/components/project-card-skeleton';
import { ProjectsEmptyState } from '@/features/projects/components/projects-empty-state';
import { ButtonLink } from '@/shared/ui/button-link';
import { ProjectCard } from '@/features/projects/components/project-card';
import { AddProjectCard } from '@/features/projects/components/add-project-card';
import PlusIcon from '@/shared/assets/icons/plus.svg';
import Link from 'next/link';
import { Pagination } from '@/shared/ui/pagination';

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
        <div className="flex items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h1 className="text-h1 text-primary-deep">Projects</h1>
            <p className="text-body-lg text-text-secondary">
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

  return (
    <div className="relative flex flex-1 flex-col gap-10 px-4 py-6 sm:px-0">
      <div className="flex items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-h1 text-primary-deep">Projects</h1>
          <p className="text-body-lg text-text-secondary">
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
  
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
        <AddProjectCard />
      </div>
  
      <Pagination className="sm:mt-20" />

      <Link
        href="/project/add"
        className="fixed right-4 bottom-24 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-linear-to-r from-brand to-brand-bright text-surface shadow-md sm:hidden"
        aria-label="Create new project"
      >
        <PlusIcon className="h-5 w-5 text-surface" aria-hidden />
      </Link>
    </div>
  );
}