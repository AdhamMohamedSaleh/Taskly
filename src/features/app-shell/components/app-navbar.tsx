'use client';

import { useEffect, useState } from 'react';
import {
  getCurrentUser,
  type CurrentUser,
} from '@/features/auth/services/user.service';
import { getInitials } from '@/shared/utils/get-initials';
import { Logo } from '@/shared/ui/logo';
import BurgerMenuIcon from '@/shared/assets/icons/burger-menu.svg';

type AppNavbarProps = {
  onMenuClick?: () => void;
};

export function AppNavbar({ onMenuClick }: AppNavbarProps) {
  const [user, setUser] = useState<CurrentUser | null>(null);

  useEffect(() => {
    let cancelled = false;

    getCurrentUser()
      .then((currentUser) => {
        if (!cancelled) {
          setUser(currentUser);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setUser(null);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const initials = user ? getInitials(user.name) || '?' : '?';

  return (
    <header className="sticky top-0 z-40 flex w-full items-center justify-between border-b border-border-light bg-surface px-4 py-3 sm:px-6 lg:px-8">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          className="cursor-pointer rounded-lg p-2 text-primary-deep hover:bg-surface-muted lg:hidden"
        >
          <BurgerMenuIcon className="h-3 w-auto" aria-hidden />
        </button>
      </div>

      <div className="absolute left-1/2 -translate-x-1/2 lg:hidden">
        <Logo />
      </div>

      <div className="flex items-center gap-3.75">
        {user ? (
          <div className="hidden flex-col items-end sm:flex">
            <p className="text-label-md text-primary-deep">{user.name}</p>
            {user.jobTitle ? (
              <p className="text-micro text-text-secondary">{user.jobTitle}</p>
            ) : null}
          </div>
        ) : null}

        <div
          aria-hidden
          className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-deep text-label-lg text-surface"
        >
          {initials}
        </div>
      </div>
    </header>
  );
}
