import { AuthGuard } from '@/features/auth/components/auth-guard';

export default function AppLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <AuthGuard>{children}</AuthGuard>;
}
