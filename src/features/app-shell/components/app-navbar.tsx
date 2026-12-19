'use client';

import { useEffect, useState } from 'react';
import {
  getCurrentUser,
  type CurrentUser,
} from '@/features/auth/services/user.service';
import { Avatar } from '@/shared/ui/avatar';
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

  return (
    <header className="sticky top-0 z-40 flex w-full items-center justify-between border-b border-black/10 bg-background-alt px-6 py-5 sm:py-3">
      <div className="flex items-center gap-2 lg:hidden">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          className="cursor-pointer rounded-lg p-2 text-primary-deep hover:bg-surface-muted"
        >
          <BurgerMenuIcon className="h-3 w-4.5" aria-hidden />
        </button>
        <span className="text-h3 text-primary-deep">TASKLY</span>
      </div>

      <div className="hidden lg:block" />

      <div className="flex items-center gap-3.75">
        {user ? (
          <div className="hidden flex-col items-end sm:flex">
            <p className="text-label-md text-primary-deep">{user.name}</p>
            {user.jobTitle ? (
              <p className="text-micro text-text-secondary">{user.jobTitle}</p>
            ) : null}
          </div>
        ) : null}

        <Avatar name={user?.name ?? ''} variant="dark" />
      </div>
    </header>
  );
}
