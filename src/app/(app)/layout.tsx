import { AppShell } from '@/features/app-shell/components/app-shell';
import { StoreProvider } from '@/shared/store/store-provider';

export default function AppLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <StoreProvider>
      <AppShell>{children}</AppShell>
    </StoreProvider>
  );
}
