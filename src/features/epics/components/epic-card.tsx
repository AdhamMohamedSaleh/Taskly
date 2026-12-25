import type { Epic } from '@/features/epics/types/epic';
import { formatDeadline } from '@/features/epics/utils/format-deadline';
import { Avatar } from '@/shared/ui/avatar';
import CreatedByIcon from '@/shared/assets/icons/created-by.svg';
import CalendarIcon from '@/shared/assets/icons/calender.svg';

export function EpicCard({ epic }: { epic: Epic }) {
  const assigneeName = epic.assignee
    ? epic.assignee.name?.trim() || epic.assignee.email || 'Unknown member'
    : null;
  const creatorName =
    epic.created_by?.name?.trim() || epic.created_by?.email || 'Unknown';

  return (
    <article className="flex h-full flex-col gap-3 rounded-lg border-l-4 border-primary-deep bg-background-alt p-4 shadow-xs">
      <span className="mb-1 w-fit rounded-xs bg-highlight px-2.5 py-1 text-micro text-primary-deep">
        {epic.epic_id}
      </span>

      <h2 className="line-clamp-2 text-label-lg text-primary-deep">
        {epic.title}
      </h2>

      <div className="mb-3 flex items-center gap-3">
        <Avatar
          name={assigneeName ?? ''}
          variant={assigneeName ? 'dark' : 'light'}
          className="size-8 rounded-xl text-label-md-2 sm:size-10 sm:rounded-xl sm:text-label-lg"
        />
        <div className="flex min-w-0 flex-col">
          <span className="text-micro-2 text-text-secondary sm:text-body-sm-2">
            Assignee
          </span>
          <span
            className={
              assigneeName
                ? 'truncate text-label-md-2 text-primary-deep sm:text-label-md'
                : 'truncate text-label-md-2 text-text-muted sm:text-label-md'
            }
          >
            {assigneeName ?? 'Unassigned'}
          </span>
        </div>
      </div>

      <div className="mt-auto flex items-center justify-between gap-4 border-t border-sidebar pt-4 text-caption-2 text-text-secondary/80">
        <p className="flex min-w-0 items-center gap-2">
          <CreatedByIcon className="h-2.5 w-3 shrink-0" aria-hidden />
          <span className="truncate">
            Created by:{' '}
            <span className="font-semibold text-primary-deep">
              {creatorName}
            </span>
          </span>
        </p>
        {epic.deadline ? (
          <p className="flex shrink-0 items-center gap-2">
            <CalendarIcon className="h-3 w-2.75 shrink-0" aria-hidden />
            {formatDeadline(epic.deadline)}
          </p>
        ) : null}
      </div>
    </article>
  );
}