'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/shared/utils/cn';
import ProjectsIcon from '@/shared/assets/icons/projects.svg';
import EpicsIcon from '@/shared/assets/icons/epics.svg';
import TasksIcon from '@/shared/assets/icons/tasks.svg';
import MembersIcon from '@/shared/assets/icons/members.svg';
import DetailsIcon from '@/shared/assets/icons/details.svg';
import { getActiveProjectId } from '@/features/projects/utils/get-active-project-id';

export function AppBottomNav() {
  const pathname = usePathname();
  const projectId = getActiveProjectId(pathname);

  const links = [
    {
      label: 'Epics',
      href: projectId ? `/project/${projectId}/epics` : '/project',
      icon: EpicsIcon,
      iconClassName: 'h-4.5 w-5',
    },
    {
      label: 'Tasks',
      href: projectId ? `/project/${projectId}/tasks` : '/project',
      icon: TasksIcon,
      iconClassName: 'h-3.75 w-5',
    },
    {
      label: 'Projects',
      href: '/project',
      icon: ProjectsIcon,
      iconClassName: 'w-[21.5px] h-4',
    },
    {
      label: 'Members',
      href: projectId ? `/project/${projectId}/members` : '/project',
      icon: MembersIcon,
      iconClassName: 'h-4 w-5.5',
    },
    {
      label: 'Details',
      href: projectId ? `/project/${projectId}/edit` : '/project',
      icon: DetailsIcon,
      iconClassName: 'h-5 w-5',
    },
  ];

  return (
    <nav
      aria-label="Project"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-black/10 bg-sidebar lg:hidden"
    >
      <ul className="flex items-center justify-center gap-10 px-7 py-3.75">
        {links.map(({ label, href, icon: Icon, iconClassName }) => {
          const isActive =
            label === 'Projects'
              ? pathname === '/project' || pathname === '/project/add'
              : projectId !== null && pathname === href;

          return (
            <li key={label} className="flex-1">
              <Link
                href={href}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'flex flex-col items-center gap-0.5',
                  isActive
                    ? 'text-micro text-primary-deep'
                    : 'text-micro-2 text-primary/70',
                )}
              >
                <Icon className={cn(iconClassName, 'shrink-0')} aria-hidden />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
