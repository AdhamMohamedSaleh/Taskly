'use client';

import { toast } from 'sonner';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getEpicDetails } from '@/features/epics/services/get-epic-details.service';
import type { Epic } from '@/features/epics/types/epic';
import { formatEpicPopupDate } from '@/features/epics/utils/format-epic-popup-date';
import { Avatar } from '@/shared/ui/avatar';
import { Button } from '@/shared/ui/button';
import ArrowUpIcon from '@/shared/assets/icons/arrow-up.svg';
import CalendarIcon from '@/shared/assets/icons/calender.svg';
import CloseIcon from '@/shared/assets/icons/close.svg';
import CopyLinkIcon from '@/shared/assets/icons/copy-link.svg';
import CreateIcon from '@/shared/assets/icons/create.svg';
import DotLinesIcon from '@/shared/assets/icons/dot-lines.svg';
import EpicIcon from '@/shared/assets/icons/epic.svg';

const fieldClassName =
  'flex h-10 w-full items-center gap-2 rounded-lg border border-input bg-surface px-2 text-body-md text-primary-deep';

type EpicDetailsModalProps = {
  projectId: string;
  epicId: string;
  onClose: () => void;
};

export function EpicDetailsModal({
  projectId,
  epicId,
  onClose,
}: EpicDetailsModalProps) {
  const router = useRouter();
  const [epic, setEpic] = useState<Epic | null>(null);
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>(
    'loading',
  );
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    let cancelled = false;
    setEpic(null);
    setStatus('loading');
    setErrorMessage('');

    getEpicDetails(projectId, epicId)
      .then((nextEpic) => {
        if (cancelled) return;
        setEpic(nextEpic);
        setStatus('success');
      })
      .catch((error: unknown) => {
        if (cancelled) return;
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
            : 'Unable to load epic details. Please try again.',
        );
        setStatus('error');
      });

    return () => {
      cancelled = true;
    };
  }, [projectId, epicId, router]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose();
      }
    }

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  async function copyLink() {
    const url = `${window.location.origin}/project/${projectId}/epics?epic=${epicId}`;
    await navigator.clipboard.writeText(url);
    toast.success('link copied');
  }

  const assigneeName = epic?.assignee
    ? epic.assignee.name?.trim() || 'Unknown member'
    : null;
  const creatorName = epic?.created_by?.name?.trim() || 'Unknown';
  const description = epic?.description?.trim() || 'No description provided';

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-primary/40 backdrop-blur-xs sm:items-center sm:bg-primary/20 sm:p-8"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="epic-details-title"
        className="flex w-full flex-col overflow-hidden rounded-t-4xl bg-background-alt shadow-card max-sm:max-h-[90%] sm:max-w-[55.3%] sm:rounded-lg 2xl:max-w-[36.22%]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
          <div className="mx-auto mt-3 h-1 w-10 rounded-full bg-border sm:hidden" />

          <div className="flex items-center justify-between gap-3 px-6 py-4 sm:px-8 sm:pt-8">
            <div className="flex min-w-0 items-center gap-2">
              <EpicIcon className="h-3.5 w-5 shrink-0" aria-hidden />
              <p className="truncate text-label-md-2 text-primary/60">
                {epic ? `EPIC-${epic.epic_number}` : 'Epic'}
              </p>
            </div>

            <div className="flex items-center gap-2">
              {status === 'success' && (
                <button
                  type="button"
                  onClick={() => void copyLink()}
                  className="flex cursor-pointer items-center gap-2 text-body-sm text-text-secondary sm:text-body-md"
                >
                  <CopyLinkIcon className="h-2 w-4" aria-hidden />
                  Copy link
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                className="flex cursor-pointer items-center justify-center p-2 text-primary/60"
                aria-label="Close epic details"
              >
                <CloseIcon className="size-3.5" aria-hidden />
              </button>
            </div>
          </div>

          {status === 'loading' && (
            <p className="px-6 pb-8 text-body-lg text-text-secondary sm:px-8">
              Loading epic details...
            </p>
          )}

          {status === 'error' && (
            <p
              className="px-6 pb-8 text-body-lg text-error sm:px-8"
              role="alert"
            >
              {errorMessage}
            </p>
          )}

          {status === 'success' && epic && (
            <div className="flex flex-col gap-5 px-6 pb-12.5 sm:gap-8 sm:px-8 sm:pb-8">
              <input
                id="epic-details-title"
                readOnly
                value={epic.title}
                className="h-13 w-full cursor-default rounded-xl border border-input bg-surface px-3 text-label-lg text-primary-deep outline-none sm:text-h3"
              />

              <textarea
                readOnly
                value={description}
                className="min-h-37.5 w-full resize-none rounded-xl border border-input bg-surface px-3 py-3 text-body-md-2 text-text-slate outline-none sm:text-body-lg sm:text-primary-deep"
              />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-2">
                  <span className="text-micro text-primary/40">Assignee</span>
                  <span className={`${fieldClassName} cursor-pointer`}>
                    <Avatar
                      name={assigneeName ?? ''}
                      variant={assigneeName ? 'dark' : 'light'}
                      className="size-6 rounded-full text-micro sm:rounded-full"
                    />
                    <span className="min-w-0 flex-1 truncate">
                      {assigneeName ?? 'Unassigned'}
                    </span>
                    <ArrowUpIcon
                      className="size-6 shrink-0 rotate-180 text-text-gray"
                      aria-hidden
                    />
                  </span>
                </label>

                <label className="flex flex-col gap-2">
                  <span className="text-micro text-primary/40">Deadline</span>
                  <span className={`${fieldClassName} cursor-pointer`}>
                    <CalendarIcon
                      className="h-4 w-4 shrink-0 text-primary/40"
                      aria-hidden
                    />
                    <span className="min-w-0 flex-1 truncate">
                      {epic.deadline ? formatEpicPopupDate(epic.deadline) : ''}
                    </span>
                    <ArrowUpIcon
                      className="size-6 shrink-0 rotate-180 text-text-gray"
                      aria-hidden
                    />
                  </span>
                </label>

                <label className="flex flex-col gap-2">
                  <span className="text-micro text-primary/40">Created By</span>
                  <span className={fieldClassName}>
                    <Avatar
                      name={creatorName}
                      variant="dark"
                      className="size-6 rounded-full text-micro sm:rounded-full"
                    />
                    <span className="min-w-0 flex-1 truncate">
                      {creatorName}
                    </span>
                  </span>
                </label>

                <label className="flex flex-col gap-2">
                  <span className="text-micro text-primary/40">Created At</span>
                  <span className={fieldClassName}>
                    <CalendarIcon
                      className="h-4 w-4 shrink-0 text-primary/40"
                      aria-hidden
                    />
                    <span className="min-w-0 flex-1 truncate">
                      {formatEpicPopupDate(epic.created_at)}
                    </span>
                  </span>
                </label>
              </div>

              <div className="flex flex-col gap-6">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-label-md text-primary-deep sm:text-h3-2">
                    Tasks
                  </h2>
                  <button
                    type="button"
                    className="flex cursor-pointer items-center gap-1 px-3 py-1.5 text-label-md text-primary-deep"
                  >
                    <CreateIcon
                      className="h-3 w-3 text-primary-deep"
                      aria-hidden
                    />
                    Add Task
                  </button>
                </div>

                <div className="flex flex-col items-center gap-4 rounded-xl border-2 border-dashed border-border/30 bg-sidebar px-4 py-12 text-center">
                  <div className="flex size-12 items-center justify-center rounded-xl bg-highlight">
                    <DotLinesIcon className="h-4 w-4.5" aria-hidden />
                  </div>
                  <p className="text-label-lg text-primary-deep max-sm:max-w-[60%]">
                    No tasks have been added to this epic yet
                  </p>
                  <Button
                    type="button"
                    className="gap-2 px-6 py-2.5 text-label-md-2 sm:text-label-lg"
                  >
                    <CreateIcon className="h-3 w-3" aria-hidden />
                    Add Task
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
