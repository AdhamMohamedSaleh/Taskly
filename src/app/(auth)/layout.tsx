import type { ReactNode } from 'react';
import { AuthNavbar } from '@/features/auth/components/auth-navbar';
import { RecoveryHashHandler } from '@/features/auth/components/recovery-hash-handler';

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-1 flex-col">
      <RecoveryHashHandler />
      <AuthNavbar />
      {children}
    </div>
  );
}
