import { AuthGuard } from '@/features/auth/components/auth-guard';
import { AppShell } from '@/features/app-shell/components/app-shell';
import { StoreProvider } from '@/shared/store/store-provider';

export default function AppLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <AuthGuard>
      <StoreProvider>
        <AppShell>{children}</AppShell>
      </StoreProvider>
    </AuthGuard>
  );
}
