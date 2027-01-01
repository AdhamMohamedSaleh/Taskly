'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { EpicCard } from '@/features/epics/components/epic-card';
import { EpicsEmptyState } from '@/features/epics/components/epics-empty-state';
import {
  EpicCardSkeleton,
  EpicsSkeleton,
} from '@/features/epics/components/epics-skeleton';
import {
  fetchEpicsPage,
  fetchMoreEpics,
  selectHasMoreEpics,
} from '@/features/epics/store/epics-list.slice';
import { useActiveProjectName } from '@/features/projects/hooks/use-active-project-name';
import { getTotalPages } from '@/features/projects/utils/pagination';
import { useInfiniteScroll } from '@/shared/hooks/use-infinite-scroll';
import { useMediaQuery } from '@/shared/hooks/use-media-query';
import { useAppDispatch, useAppSelector } from '@/shared/store/hooks';
import { Breadcrumb } from '@/shared/ui/breadcrumb';
import { ButtonLink } from '@/shared/ui/button-link';
import { ErrorState } from '@/shared/ui/error-state';
import { Pagination } from '@/shared/ui/pagination';
import CreateIcon from '@/shared/assets/icons/create.svg';
import SearchIcon from '@/shared/assets/icons/search.svg';

const MOBILE_QUERY = '(max-width: 639px)';
const SEARCH_DEBOUNCE_MS = 300;

const ERROR_MESSAGE =
  "We're having trouble retrieving your project epics right now. Please try again in a moment.";

function getEpicsPageHref(projectId: string, page: number) {
  return page === 1
    ? `/project/${projectId}/epics`
    : `/project/${projectId}/epics?page=${page}`;
}

export function EpicsPageContent({
  projectId,
  page,
}: {
  projectId: string;
  page: number;
}) {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const projectName = useActiveProjectName(projectId);
  const isMobile = useMediaQuery(MOBILE_QUERY);
  const [searchInput, setSearchInput] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const {
    epics,
    totalCount,
    limit,
    status,
    errorStatus,
    loadingMore,
    loadMoreFailed,
  } = useAppSelector((state) => state.epicsList);
  const hasMore = useAppSelector(selectHasMoreEpics);
  const totalPages = getTotalPages(totalCount, limit);
  const requestedPage = isMobile ? 1 : page;

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setSearchTerm(searchInput);
    }, SEARCH_DEBOUNCE_MS);

    return () => window.clearTimeout(timeoutId);
  }, [searchInput]);

  useEffect(() => {
    if (searchTerm && page !== 1) {
      router.replace(getEpicsPageHref(projectId, 1));
    }
  }, [searchTerm, page, projectId, router]);

  useEffect(() => {
    if (isMobile === null) {
      return;
    }
    if (searchTerm && page !== 1) {
      return;
    }
    void dispatch(
      fetchEpicsPage({ projectId, page: requestedPage, search: searchTerm }),
    );
  }, [dispatch, projectId, requestedPage, searchTerm, isMobile, page]);

  useEffect(() => {
    if (errorStatus === 401) {
      router.replace('/login');
    }
  }, [errorStatus, router]);

  useEffect(() => {
    if (status === 'success' && totalPages > 0 && requestedPage > totalPages) {
      router.replace(getEpicsPageHref(projectId, totalPages));
    }
  }, [status, totalPages, requestedPage, projectId, router]);

  const loadMore = useCallback(() => {
    void dispatch(fetchMoreEpics(projectId));
  }, [dispatch, projectId]);

  const reload = useCallback(() => {
    void dispatch(
      fetchEpicsPage({ projectId, page: requestedPage, search: searchTerm }),
    );
  }, [dispatch, projectId, requestedPage, searchTerm]);

  const sentinelRef = useInfiniteScroll<HTMLDivElement>(
    loadMore,
    isMobile === true &&
      status === 'success' &&
      hasMore &&
      !loadingMore &&
      !loadMoreFailed,
  );

  if (
    ((status === 'idle' || status === 'loading') &&
      !searchTerm &&
      epics.length === 0) ||
    errorStatus === 401
  ) {
    return <EpicsSkeleton />;
  }

  if (status === 'error') {
    return <ErrorState message={ERROR_MESSAGE} onRetry={reload} />;
  }

  if (totalCount === 0 && !searchTerm) {
    return <EpicsEmptyState projectId={projectId} />;
  }

  const newEpicHref = `/project/${projectId}/epics/new`;
  const showSearchEmpty = status === 'success' && totalCount === 0;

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
                value={searchInput}
                onChange={(event) => setSearchInput(event.target.value)}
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

      {status === 'loading' ? (
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-6">
          {Array.from({ length: 6 }).map((_, index) => (
            <li key={index}>
              <EpicCardSkeleton />
            </li>
          ))}
        </ul>
      ) : showSearchEmpty ? (
        <p className="text-body-lg text-text-secondary" role="status">
          No epics found matching your search
        </p>
      ) : (
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-6">
          {epics.map((epic) => (
            <li key={epic.id}>
              <EpicCard epic={epic} />
            </li>
          ))}
          {loadingMore && (
            <li>
              <EpicCardSkeleton />
            </li>
          )}
        </ul>
      )}

      {isMobile && hasMore && status === 'success' && (
        <div ref={sentinelRef} aria-hidden className="h-px" />
      )}

      {loadMoreFailed && (
        <div className="flex items-center justify-center gap-2 text-body-md text-error">
          <p role="alert">Failed to load epics</p>
          <button
            type="button"
            onClick={loadMore}
            className="cursor-pointer underline"
          >
            Retry
          </button>
        </div>
      )}

      {isMobile === false && status === 'success' && (
        <Pagination
          currentPage={page}
          totalPages={totalPages}
          getPageHref={(nextPage) => getEpicsPageHref(projectId, nextPage)}
          className="sm:mt-10"
        />
      )}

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