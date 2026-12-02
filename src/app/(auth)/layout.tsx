import type { ReactNode } from 'react';
import { AuthNavbar } from '@/features/auth/components/auth-navbar';

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-1 flex-col">
      <AuthNavbar />
      {children}
    </div>
  );
}
