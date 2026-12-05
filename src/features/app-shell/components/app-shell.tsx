'use client';

import { useState } from 'react';
import { AppNavbar } from '@/features/app-shell/components/app-navbar';
import { AppSidebar } from '@/features/app-shell/components/app-sidebar';

type AppShellProps = {
  children: React.ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen">
      <AppSidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <AppNavbar onMenuClick={() => setMenuOpen(true)} />
        <main className="flex flex-1 flex-col px-4 py-6 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}
