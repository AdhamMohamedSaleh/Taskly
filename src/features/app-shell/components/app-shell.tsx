'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useAppDispatch } from '@/shared/store/hooks';
import { fetchActiveProject } from '@/features/projects/store/active-project.slice';
import { getActiveProjectId } from '@/features/projects/utils/get-active-project-id';
import { AppNavbar } from '@/features/app-shell/components/app-navbar';
import { AppSidebar } from '@/features/app-shell/components/app-sidebar';
import { AppDrawer } from '@/features/app-shell/components/app-drawer';
import { AppBottomNav } from '@/features/app-shell/components/app-bottom-nav';

type AppShellProps = {
  children: React.ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const dispatch = useAppDispatch();
  const projectId = getActiveProjectId(pathname);

  useEffect(() => {
    if (projectId) {
      void dispatch(fetchActiveProject(projectId));
    }
  }, [projectId, dispatch]);

  return (
    <div className="flex min-h-screen">
      <AppSidebar />
      <AppDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />
      <div className="flex min-w-0 flex-1 flex-col">
        <AppNavbar onMenuClick={() => setMenuOpen(true)} />
        <main className="flex flex-1 flex-col bg-background-alt pb-24 sm:bg-background sm:px-6 lg:pt-6 lg:pb-6 lg:pl-8">
          {children}
        </main>
        <AppBottomNav />
      </div>
    </div>
  );
}
