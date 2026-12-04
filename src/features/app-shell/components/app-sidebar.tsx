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
  { label: 'Projects', href: '/project', icon: ProjectsIcon },
  { label: 'My Statistics', href: '/statistics', icon: StatisticsIcon },
];

export function AppSidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        'sticky top-0 hidden h-screen shrink-0 flex-col bg-sidebar transition-[width] lg:flex',
        collapsed ? 'w-20' : 'w-64',
      )}
    >
      <div className="flex h-16 items-center px-6">
        {collapsed ? (
          <TasklyLogoIcon
            className="h-5 w-auto text-primary-deep"
            aria-hidden
          />
        ) : (
          <Logo />
        )}
      </div>

      <nav aria-label="Primary" className="flex flex-col gap-1 px-4">
        {NAV_LINKS.map(({ label, href, icon: Icon }) => {
          const isActive = pathname === href;

          return (
            <Link
              key={href}
              href={href}
              aria-current={isActive ? 'page' : undefined}
              className={cn(
                'flex items-center gap-3 rounded-sm px-3 py-2.5 text-body-md',
                isActive
                  ? 'bg-background-alt text-primary-deep shadow-sm'
                  : 'text-text-secondary hover:bg-surface/75',
                collapsed && 'justify-center px-0',
              )}
            >
              <Icon className="h-4 w-auto shrink-0" aria-hidden />
              {collapsed ? null : label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto flex flex-col gap-1 border-t border-border/40 px-3 py-3">
        <button
          type="button"
          aria-label="Logout"
          className={cn(
            'flex cursor-pointer items-center gap-3 rounded-sm px-3 py-2.5 text-body-md text-error hover:bg-surface/60',
            collapsed && 'justify-center px-0',
          )}
        >
          <LogoutIcon className="h-4 w-auto shrink-0" aria-hidden />
          {collapsed ? null : 'Logout'}
        </button>

        <button
          type="button"
          onClick={() => setCollapsed((value) => !value)}
          aria-expanded={!collapsed}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          className={cn(
            'flex cursor-pointer items-center gap-3 rounded-sm px-3 py-2.5 text-body-md text-text-secondary hover:bg-surface/60',
            collapsed && 'justify-center px-0',
          )}
        >
          <CollapseIcon
            className={cn('h-5 w-auto shrink-0', collapsed && 'rotate-180')}
            aria-hidden
          />
          {collapsed ? null : 'Collapse'}
        </button>
      </div>
    </aside>
  );
}
