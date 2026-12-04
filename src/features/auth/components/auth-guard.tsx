'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getSession } from '@/features/auth/services/session.service';

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();

  useEffect(() => {
    let cancelled = false;

    getSession().then((session) => {
      if (!cancelled && !session) {
        router.replace('/login');
      }
    });

    return () => {
      cancelled = true;
    };
  }, [router]);

  return <>{children}</>;
}
