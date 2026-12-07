'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/shared/utils/cn';
import { Logo } from '@/shared/ui/logo';
import { useLogout } from '@/features/auth/hooks/use-logout';
import ProjectsIcon from '@/shared/assets/icons/projects.svg';
import StatisticsIcon from '@/shared/assets/icons/statistics.svg';
import LogoutIcon from '@/shared/assets/icons/logout.svg';
import CollapseIcon from '@/shared/assets/icons/collapse.svg';
import TasklyLogoIcon from '@/shared/assets/icons/taskly-logo.svg';
import FolderIcon from '@/shared/assets/icons/folder.svg';
import ArrowUpIcon from '@/shared/assets/icons/arrow-up.svg';
import EpicsIcon from '@/shared/assets/icons/epics.svg';
import TasksIcon from '@/shared/assets/icons/tasks.svg';
import MembersIcon from '@/shared/assets/icons/members.svg';
import DetailsIcon from '@/shared/assets/icons/details.svg';

export const NAV_LINKS = [
  {
    label: 'Projects',
    href: '/project',
    icon: ProjectsIcon,
    iconClassName: 'w-[21.5px] h-4',
  },
  {
    label: 'My Statistics',
    href: '/statistics',
    icon: StatisticsIcon,
    iconClassName: 'w-3.5 h-3.5',
  },
];

export const PROJECT_LINKS = [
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

export function AppSidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [projectOpen, setProjectOpen] = useState(true);
  const [projectMenuOpen, setProjectMenuOpen] = useState(false);
  const pathname = usePathname();
  const { logout, isLoggingOut } = useLogout();

  const isProjectRoute = PROJECT_LINKS.some((link) => pathname === link.href);
  const isProjectsNavActive = pathname === '/project' && !projectMenuOpen;
  const isFolderActive = projectMenuOpen || isProjectRoute;

  return (
    <aside
      className={cn(
        'sticky top-0 hidden h-screen shrink-0 flex-col bg-sidebar lg:flex',
        collapsed ? 'w-20' : 'w-64',
      )}
    >
      <div
        className={cn(
          'flex h-16 items-center',
          collapsed ? 'justify-center px-0' : 'px-6',
        )}
      >
        {collapsed ? (
          <TasklyLogoIcon
            className="h-5 w-auto text-primary-deep"
            aria-hidden
          />
        ) : (
          <Logo />
        )}
      </div>

      <nav
        aria-label="Primary"
        className={cn('mt-6 flex flex-col gap-1', collapsed ? 'px-5' : 'px-4')}
      >
        {NAV_LINKS.map(({ label, href, icon: Icon, iconClassName }) => {
          const isActive =
            href === '/project' ? isProjectsNavActive : pathname === href;

          return (
            <Link
              key={href}
              href={href}
              aria-current={isActive ? 'page' : undefined}
              className={cn(
                collapsed
                  ? 'mx-auto flex h-10 w-10 items-center justify-center rounded-sm text-primary-deep'
                  : 'flex items-center gap-3 rounded-sm px-3 py-2.5 text-body-md text-primary-deep',
                isActive
                  ? 'bg-background-alt shadow-sm'
                  : 'hover:bg-surface/75',
              )}
            >
              <Icon className={cn(iconClassName, 'shrink-0')} aria-hidden />
              {collapsed ? null : label}
            </Link>
          );
        })}
      </nav>
      <div className={cn('mt-4', collapsed ? 'px-5' : 'px-4')}>
        <div className="border-t border-black/10 pt-4">
          {collapsed ? (
            <div className="relative mx-auto flex h-12 w-10 items-center justify-center">
              <button
                type="button"
                onClick={() => setProjectMenuOpen((value) => !value)}
                aria-expanded={projectMenuOpen}
                aria-haspopup="menu"
                aria-label="Active project menu"
                className={cn(
                  'flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm text-primary-deep',
                  isFolderActive
                    ? 'bg-background-alt shadow-sm'
                    : 'hover:bg-surface/75',
                )}
              >
                <FolderIcon className="block h-5 w-5 shrink-0" aria-hidden />
              </button>

              {projectMenuOpen ? (
                <div
                  role="menu"
                  className="absolute top-0 left-full z-50 ml-5 w-56 rounded-r-lg bg-input p-2 shadow-card"
                >
                  <span
                    aria-hidden
                    className="absolute top-3.5 -left-0.5 size-2 rotate-45 bg-input"
                  />
                  <div className="relative flex flex-col gap-1">
                    {PROJECT_LINKS.map(
                      ({ label, href, icon: Icon, iconClassName }) => {
                        const isActive = pathname === href;

                        return (
                          <Link
                            key={href}
                            href={href}
                            role="menuitem"
                            aria-current={isActive ? 'page' : undefined}
                            onClick={() => setProjectMenuOpen(false)}
                            className={cn(
                              'flex items-center gap-3 rounded-full p-3 text-body-md text-primary-deep',
                              isActive ? 'bg-surface' : 'hover:bg-surface/75',
                            )}
                          >
                            <Icon
                              className={cn(iconClassName, 'block shrink-0')}
                              aria-hidden
                            />
                            {label}
                          </Link>
                        );
                      },
                    )}
                  </div>
                </div>
              ) : null}
            </div>
          ) : (
            <div className="overflow-hidden rounded-md bg-surface">
              <button
                type="button"
                onClick={() => setProjectOpen((value) => !value)}
                aria-expanded={projectOpen}
                className={cn(
                  'flex h-12 w-full cursor-pointer items-center gap-3 bg-input p-3 text-label-md text-primary-deep',
                  projectOpen ? 'rounded-t-md' : 'rounded-md',
                )}
              >
                <FolderIcon className="block h-5 w-5 shrink-0" aria-hidden />
                <span className="min-w-0 flex-1 truncate text-left">
                  Active Project Na...
                </span>
                <ArrowUpIcon
                  className={cn(
                    'h-6 w-6 shrink-0 text-text-gray transition-transform',
                    !projectOpen && 'rotate-180',
                  )}
                  aria-hidden
                />
              </button>

              {projectOpen ? (
                <div className="flex flex-col gap-1 p-2">
                  {PROJECT_LINKS.map(
                    ({ label, href, icon: Icon, iconClassName }) => {
                      const isActive = pathname === href;

                      return (
                        <Link
                          key={href}
                          href={href}
                          aria-current={isActive ? 'page' : undefined}
                          className={cn(
                            'flex items-center gap-3 rounded-sm p-3 text-body-md text-primary-deep',
                            isActive
                              ? 'bg-background-alt'
                              : 'rounded-full hover:bg-sidebar',
                          )}
                        >
                          <Icon
                            className={cn(iconClassName, 'shrink-0')}
                            aria-hidden
                          />
                          {label}
                        </Link>
                      );
                    },
                  )}
                </div>
              ) : null}
            </div>
          )}
        </div>
      </div>
      <div className={cn('mt-auto', collapsed ? 'px-5' : 'px-4')}>
        <div
          className={cn(
            'flex flex-col gap-1 border-t border-border/20 py-3',
            collapsed ? 'px-0' : '',
          )}
        >
          <button
            type="button"
            onClick={() => {
              setCollapsed((value) => !value);
              setProjectMenuOpen(false);
            }}
            aria-expanded={!collapsed}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className={cn(
              collapsed
                ? 'mx-auto flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm text-primary-deep hover:bg-surface'
                : 'flex cursor-pointer items-center gap-3 rounded-sm px-3 py-2.5 text-body-md text-primary-deep hover:bg-surface',
            )}
          >
            <CollapseIcon
              className={cn('h-5 w-3 shrink-0', collapsed && 'rotate-180')}
              aria-hidden
            />
            {collapsed ? null : 'Collapse'}
          </button>

          <button
            type="button"
            aria-label="Logout"
            disabled={isLoggingOut}
            onClick={() => {
              void logout();
            }}
            className={cn(
              collapsed
                ? 'mx-auto flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm text-error hover:bg-surface disabled:opacity-50'
                : 'flex cursor-pointer items-center gap-3 rounded-sm px-3 py-2.5 text-body-md text-error hover:bg-surface disabled:opacity-50',
            )}
          >
            <LogoutIcon className="h-4.5 w-4.5 shrink-0" aria-hidden />
            {collapsed ? null : isLoggingOut ? 'Logging out...' : 'Logout'}
          </button>
        </div>
      </div>
    </aside>
  );
}
