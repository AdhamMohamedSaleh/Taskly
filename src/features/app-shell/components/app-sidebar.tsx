'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/shared/utils/cn';
import { Logo } from '@/shared/ui/logo';
import ProjectsIcon from '@/shared/assets/icons/projects.svg';
import StatisticsIcon from '@/shared/assets/icons/statistics.svg';
import LogoutIcon from '@/shared/assets/icons/logout.svg';
import CollapseIcon from '@/shared/assets/icons/collapse.svg';
import TasklyLogoIcon from '@/shared/assets/icons/taskly-logo.svg';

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

export function AppSidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();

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
        className={cn('flex flex-col gap-1', collapsed ? 'px-5' : 'px-4')}
      >
        {NAV_LINKS.map(({ label, href, icon: Icon, iconClassName }) => {
          const isActive = pathname === href;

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

      <div
        className={cn(
          'mt-auto flex flex-col gap-1 border-t border-border/40 py-3',
          collapsed ? 'px-0' : 'px-4',
        )}
      >
        <button
          type="button"
          onClick={() => setCollapsed((value) => !value)}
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
          className={cn(
            collapsed
              ? 'mx-auto flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm text-error hover:bg-surface'
              : 'flex cursor-pointer items-center gap-3 rounded-sm px-3 py-2.5 text-body-md text-error hover:bg-surface',
          )}
        >
          <LogoutIcon className="h-4.5 w-4.5 shrink-0" aria-hidden />
          {collapsed ? null : 'Logout'}
        </button>
      </div>
    </aside>
  );
}
