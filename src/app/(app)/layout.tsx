import { AuthGuard } from '@/features/auth/components/auth-guard';
import { AppNavbar } from '@/features/app-shell/components/app-navbar';
import { AppSidebar } from '@/features/app-shell/components/app-sidebar';

export default function AppLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <AuthGuard>
      <div className="flex min-h-screen">
        <AppSidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          <AppNavbar />
          <main className="flex flex-1 flex-col px-4 py-6 sm:px-6 lg:px-8">
            {children}
          </main>
        </div>
      </div>
    </AuthGuard>
  );
}
