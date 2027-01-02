'use client';

import { useCallback, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ProjectCardSkeleton,
  ProjectListSkeleton,
} from '@/features/projects/components/project-card-skeleton';
import { ProjectsEmptyState } from '@/features/projects/components/projects-empty-state';
import { ProjectCard } from '@/features/projects/components/project-card';
import { AddProjectCard } from '@/features/projects/components/add-project-card';
import {
  fetchMoreProjects,
  fetchProjectsPage,
  selectHasMoreProjects,
} from '@/features/projects/store/projects-list.slice';
import { getTotalPages } from '@/features/projects/utils/pagination';
import { useInfiniteScroll } from '@/shared/hooks/use-infinite-scroll';
import { useMediaQuery } from '@/shared/hooks/use-media-query';
import { useAppDispatch, useAppSelector } from '@/shared/store/hooks';
import { ButtonLink } from '@/shared/ui/button-link';
import { Pagination } from '@/shared/ui/pagination';
import CreateIcon from '@/shared/assets/icons/create.svg';
import WrongIcon from '@/shared/assets/icons/wrong.svg';

const MOBILE_QUERY = '(max-width: 639px)';

function getProjectsPageHref(page: number) {
  return page === 1 ? '/project' : `/project?page=${page}`;
}

type ProjectsPageContentProps = {
  page: number;
};

export function ProjectsPageContent({ page }: ProjectsPageContentProps) {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const isMobile = useMediaQuery(MOBILE_QUERY);
  const {
    projects,
    totalCount,
    limit,
    status,
    errorStatus,
    loadingMore,
    loadMoreFailed,
  } = useAppSelector((state) => state.projectsList);
  const hasMore = useAppSelector(selectHasMoreProjects);
  const totalPages = getTotalPages(totalCount, limit);
  const requestedPage = isMobile ? 1 : page;

  useEffect(() => {
    if (isMobile === null) {
      return;
    }
    void dispatch(fetchProjectsPage(requestedPage));
  }, [dispatch, requestedPage, isMobile]);

  useEffect(() => {
    if (errorStatus === 401) {
      router.replace('/login');
    }
  }, [errorStatus, router]);

  useEffect(() => {
    if (status === 'success' && totalPages > 0 && requestedPage > totalPages) {
      router.replace(getProjectsPageHref(totalPages));
    }
  }, [status, totalPages, requestedPage, router]);

  const loadMore = useCallback(() => {
    void dispatch(fetchMoreProjects());
  }, [dispatch]);

  const sentinelRef = useInfiniteScroll<HTMLDivElement>(
    loadMore,
    isMobile === true &&
      status === 'success' &&
      hasMore &&
      !loadingMore &&
      !loadMoreFailed,
  );

  if (status === 'idle' || status === 'loading' || errorStatus === 401) {
    return (
      <div className="relative flex flex-1 flex-col gap-6 p-6 sm:gap-10 sm:px-0 sm:py-2">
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

  if (status === 'error') {
    return (
      <div className="flex flex-1 flex-col items-center justify-center px-6 py-16 text-center">
        <div className="flex flex-col items-center gap-6">
          <div className="flex items-center justify-center rounded-xl bg-error-light px-4.5 py-5">
            <WrongIcon
              className="h-[24.75px] w-[27.5px] text-error"
              aria-hidden
            />
          </div>

          <div className="flex flex-col items-center gap-2 sm:max-w-[42%]">
            <h1 className="text-h3 text-primary-deep">Something went wrong</h1>
            <p className="text-body-lg text-text-secondary">
              We&apos;re having trouble retrieving your projects right now.
              Please try again in a moment.
            </p>
          </div>

          <button
            type="button"
            onClick={() => void dispatch(fetchProjectsPage(requestedPage))}
            className="cursor-pointer rounded-xs bg-primary-deep px-6 py-2.5 text-label-lg text-surface hover:bg-primary-deep/90"
          >
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  if (totalCount === 0) {
    return <ProjectsEmptyState />;
  }

  return (
    <div className="relative flex flex-1 flex-col gap-6 p-6 sm:gap-10 sm:px-0 sm:py-2">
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
        {loadingMore && <ProjectCardSkeleton />}
        <AddProjectCard />
      </div>

      {isMobile && hasMore && (
        <div ref={sentinelRef} aria-hidden className="h-px" />
      )}

      {loadMoreFailed && (
        <div className="flex items-center justify-center gap-2 text-body-md text-error">
          <p role="alert">Failed to load projects</p>
          <button
            type="button"
            onClick={loadMore}
            className="cursor-pointer underline"
          >
            Retry
          </button>
        </div>
      )}

      {!isMobile && (
        <Pagination
          currentPage={page}
          totalPages={totalPages}
          getPageHref={getProjectsPageHref}
          className="sm:mt-20"
        />
      )}

      <Link
        href="/project/add"
        className="fixed right-4 bottom-20 z-30 flex h-14 w-14 items-center justify-center rounded-xl bg-linear-to-r from-brand to-brand-bright text-surface shadow-md sm:hidden"
        aria-label="Create new project"
      >
        <CreateIcon className="h-3.5 w-3.5" aria-hidden />
      </Link>
    </div>
  );
}
