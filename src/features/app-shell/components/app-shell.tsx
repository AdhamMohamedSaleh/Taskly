'use client';

import { useState } from 'react';
import { AppNavbar } from '@/features/app-shell/components/app-navbar';
import { AppSidebar } from '@/features/app-shell/components/app-sidebar';
import { AppDrawer } from '@/features/app-shell/components/app-drawer';
import { AppBottomNav } from '@/features/app-shell/components/app-bottom-nav';

type AppShellProps = {
  children: React.ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen">
      <AppSidebar />
      <AppDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />
      <div className="flex min-w-0 flex-1 flex-col">
        <AppNavbar onMenuClick={() => setMenuOpen(true)} />
        <main className="flex flex-1 flex-col bg-background-alt pb-24 sm:bg-background sm:px-6 lg:pb-6 lg:pl-8 lg:pt-6">
          {children}
        </main>
        <AppBottomNav />
      </div>
    </div>
  );
}
