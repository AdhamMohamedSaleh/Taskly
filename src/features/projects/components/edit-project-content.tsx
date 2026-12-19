'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  getProjectById,
  type ProjectSummary,
} from '@/features/projects/services/get-project-by-id.service';
import { EditProjectForm } from '@/features/projects/components/edit-project-form';
import ArrowBreadcrumbIcon from '@/shared/assets/icons/arrow-breadcrumb.svg';
import WrongIcon from '@/shared/assets/icons/wrong.svg';

type State =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'success'; project: ProjectSummary };

type EditProjectContentProps = {
  projectId: string;
};

export function EditProjectContent({ projectId }: EditProjectContentProps) {
  const [state, setState] = useState<State>({ status: 'loading' });
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let cancelled = false;

    getProjectById(projectId)
      .then((project) => {
        if (!cancelled) setState({ status: 'success', project });
      })
      .catch((error) => {
        if (!cancelled) {
          setState({
            status: 'error',
            message:
              error instanceof Error
                ? error.message
                : 'Unable to load project. Please try again.',
          });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [projectId, reloadKey]);

  if (state.status === 'loading') {
    return (
      <div className="flex flex-1 items-center justify-center">
        <p className="text-body-md text-text-secondary">Loading...</p>
      </div>
    );
  }

  if (state.status === 'error') {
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
            <p className="text-body-lg text-text-secondary" role="alert">
              {state.message}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setState({ status: 'loading' });
              setReloadKey((key) => key + 1);
            }}
            className="cursor-pointer rounded-xs bg-primary-deep px-6 py-2.5 text-label-lg text-surface hover:bg-primary-deep/90"
          >
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col gap-4">
      <nav
        aria-label="Breadcrumb"
        className="hidden items-center gap-2 text-label-md-2 uppercase sm:flex"
      >
        <Link
          href="/project"
          className="text-text-secondary/60 hover:text-text-secondary"
        >
          Projects
        </Link>
        <ArrowBreadcrumbIcon
          className="h-1.5 w-1 text-text-secondary"
          aria-hidden
        />
        <span className="max-w-56 truncate text-text-secondary/60">
          {state.project.name}
        </span>
        <ArrowBreadcrumbIcon
          className="h-1.5 w-1 text-text-secondary"
          aria-hidden
        />
        <span className="text-primary-deep">Edit</span>
      </nav>

      <h1 className="hidden text-display-md text-primary-deep sm:block">
        Edit Project
      </h1>

      <EditProjectForm project={state.project} />
    </div>
  );
}
