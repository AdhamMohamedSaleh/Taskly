import Link from 'next/link';
import type { Project } from '@/features/projects/types/project';
import { formatCreatedAt } from '@/features/projects/utils/format-created-at';
import EpicsIcon from '@/shared/assets/icons/epics.svg';
import TasksIcon from '@/shared/assets/icons/tasks.svg';
import MembersIcon from '@/shared/assets/icons/members.svg';
import EditIcon from '@/shared/assets/icons/edit.svg';

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  const href = `/project/${project.id}/epics`;

  return (
    <article className="flex h-full flex-col gap-4 rounded-lg border border-border/20 bg-background-alt p-6 shadow-xs">
      <Link
        href={href}
        className="flex min-w-0 flex-1 flex-col gap-2 outline-none"
      >
        <h2 className="truncate text-h3 text-primary-deep">{project.name}</h2>
        <p className="line-clamp-3 text-body-md-2 text-text-secondary">
          {project.description?.trim() || 'No description provided.'}
        </p>
      </Link>

      <div className="mt-auto flex flex-col gap-4 pt-4">
        <div className="flex max-xl:flex-wrap items-center gap-x-3.5 gap-y-2 text-primary-deep">
          <Link
            href={href}
            className="inline-flex items-center gap-1 text-micro text-primary-deep"
          >
            <EpicsIcon className="h-4.5 w-5 shrink-0" aria-hidden />
            Epics
          </Link>
          <Link
            href={`/project/${project.id}/tasks`}
            className="inline-flex items-center gap-1 text-micro text-primary-deep"
          >
            <TasksIcon className="h-3.75 w-5 shrink-0" aria-hidden />
            Tasks
          </Link>
          <Link
            href={`/project/${project.id}/members`}
            className="inline-flex items-center gap-1 text-micro text-primary-deep"
          >
            <MembersIcon className="h-3.5 w-5 shrink-0" aria-hidden />
            Members
          </Link>
          <Link
            href={`/project/${project.id}/edit`}
            className="inline-flex items-center gap-1 text-micro text-primary-deep"
          >
            <EditIcon className="h-5 w-5 shrink-0" aria-hidden />
            Edit
          </Link>
        </div>

        <div className="flex items-center justify-between gap-1 border-t border-border/20 pt-4.5">
          <span className="text-caption tracking-[0.55px] text-text-muted uppercase">
            Created At
          </span>
          <span className="text-body-md text-text-secondary">
            {formatCreatedAt(project.created_at)}
          </span>
        </div>
      </div>
    </article>
  );
}
