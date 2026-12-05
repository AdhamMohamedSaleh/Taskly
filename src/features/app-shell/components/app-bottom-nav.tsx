'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/shared/utils/cn';
import ProjectsIcon from '@/shared/assets/icons/projects.svg';
import EpicsIcon from '@/shared/assets/icons/epics.svg';
import TasksIcon from '@/shared/assets/icons/tasks.svg';
import MembersIcon from '@/shared/assets/icons/members.svg';
import DetailsIcon from '@/shared/assets/icons/details.svg';

const BOTTOM_LINKS = [
  {
    label: 'Epics',
    href: '/project/epics',
    icon: EpicsIcon,
    iconClassName: 'h-4.5 w-5',
  },
  {
    label: 'Tasks',
    href: '/project/tasks',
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
    href: '/project/members',
    icon: MembersIcon,
    iconClassName: 'h-4 w-5.5',
  },
  {
    label: 'Details',
    href: '/project/details',
    icon: DetailsIcon,
    iconClassName: 'h-5 w-5',
  },
];

export function AppBottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Project"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-black/10 bg-sidebar lg:hidden"
    >
      <ul className="flex items-center justify-center gap-10 px-7 py-3.75">
        {BOTTOM_LINKS.map(({ label, href, icon: Icon, iconClassName }) => {
          const isActive = pathname === href;

          return (
            <li key={href} className="flex-1">
              <Link
                href={href}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'flex flex-col items-center gap-0.5 text-micro-2',
                  isActive ? 'text-primary-deep' : 'text-primary/70',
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
