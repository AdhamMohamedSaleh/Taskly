'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getSession } from '@/features/auth/services/session.service';

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [status, setStatus] = useState<'loading' | 'authenticated' | 'anonymous'>(
    'loading',
  );

  useEffect(() => {
    let cancelled = false;

    getSession()
      .then((session) => {
        if (cancelled) {
          return;
        }

        if (!session) {
          setStatus('anonymous');
          router.replace('/login');
          return;
        }

        setStatus('authenticated');
      })
      .catch(() => {
        if (cancelled) {
          return;
        }

        setStatus('anonymous');
        router.replace('/login');
      });

    return () => {
      cancelled = true;
    };
  }, [router]);

  if (status !== 'authenticated') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-body-md text-text-secondary">Loading...</p>
      </div>
    );
  }

  return <>{children}</>;
}
