'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/shared/utils/cn';
import { Logo } from '@/shared/ui/logo';
import LogoutIcon from '@/shared/assets/icons/logout.svg';
import CloseIcon from '@/shared/assets/icons/close.svg';
import FolderIcon from '@/shared/assets/icons/folder.svg';
import ArrowUpIcon from '@/shared/assets/icons/arrow-up.svg';
import { NAV_LINKS } from '@/features/app-shell/components/app-sidebar';
import { useLogout } from '@/features/auth/hooks/use-logout';
import { getActiveProjectId } from '@/features/projects/utils/get-active-project-id';
import { getProjectLinks } from '@/features/projects/utils/get-project-links';
import { useActiveProjectName } from '@/features/projects/hooks/use-active-project-name';

type AppDrawerProps = {
  open: boolean;
  onClose: () => void;
};

export function AppDrawer({ open, onClose }: AppDrawerProps) {
  const pathname = usePathname();
  const [projectOpen, setProjectOpen] = useState(true);
  const { logout, isLoggingOut } = useLogout();
  const projectId = getActiveProjectId(pathname);
  const projectLinks = projectId ? getProjectLinks(projectId) : [];
  const projectName = useActiveProjectName(projectId);
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <div className="flex h-full w-full flex-col bg-sidebar">
        <div className="flex items-center justify-between p-4">
          <Logo />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="cursor-pointer rounded-lg p-2 text-primary/60 hover:bg-surface-muted"
          >
            <CloseIcon className="h-3.5 w-3.5" aria-hidden />
          </button>
        </div>

        <nav aria-label="Primary" className="mt-2 flex flex-col gap-1 px-4">
          {NAV_LINKS.map(({ label, href, icon: Icon, iconClassName }) => {
            const isActive = pathname === href;

            return (
              <Link
                key={href}
                href={href}
                onClick={onClose}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'flex items-center gap-3 rounded-sm px-3 py-2.5 text-body-md text-primary-deep',
                  isActive
                    ? 'bg-background-alt shadow-sm'
                    : 'hover:bg-surface/75',
                )}
              >
                <Icon className={cn(iconClassName, 'shrink-0')} aria-hidden />
                {label}
              </Link>
            );
          })}
        </nav>

        {projectId ? (
          <div className="mt-4 px-4">
            <div className="border-t border-black/10 pt-4">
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
                    {projectName ?? 'Loading...'}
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
                    {projectLinks.map(
                      ({ label, href, icon: Icon, iconClassName }) => {
                        const isActive = pathname === href;

                        return (
                          <Link
                            key={href}
                            href={href}
                            onClick={onClose}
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
            </div>
          </div>
        ) : null}
        <div className="mt-auto px-4 py-3">
          <button
            type="button"
            aria-label="Logout"
            disabled={isLoggingOut}
            onClick={() => {
              void logout();
            }}
            className="flex cursor-pointer items-center gap-3 rounded-sm px-3 py-2.5 text-body-md text-error hover:bg-surface disabled:opacity-50"
          >
            <LogoutIcon className="h-4.5 w-4.5 shrink-0" aria-hidden />
            {isLoggingOut ? 'Logging out...' : 'Logout'}
          </button>
        </div>
      </div>
    </div>
  );
}
