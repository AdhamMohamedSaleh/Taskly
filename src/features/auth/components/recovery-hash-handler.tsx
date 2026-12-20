'use client';

import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';

export function RecoveryHashHandler() {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (pathname === '/reset-password') {
      return;
    }

    const hash = window.location.hash.replace(/^#/, '');
    if (!hash) {
      return;
    }

    const params = new URLSearchParams(hash);
    const errorCode = params.get('error_code');
    const type = params.get('type');
    const accessToken = params.get('access_token');

    if (errorCode) {
      window.history.replaceState(null, '', pathname);
      router.replace('/forgot-password');
      return;
    }

    if (type !== 'recovery' || !accessToken) {
      return;
    }

    void (async () => {
      try {
        const response = await fetch('/api/auth/recovery-session', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ accessToken }),
        });

        if (!response.ok) {
          window.history.replaceState(null, '', pathname);
          router.replace('/forgot-password');
          return;
        }

        window.history.replaceState(null, '', '/reset-password');
        if (pathname !== '/reset-password') {
          router.replace('/reset-password');
        }
      } catch {
        window.history.replaceState(null, '', pathname);
        router.replace('/forgot-password');
      }
    })();
  }, [pathname, router]);

  return null;
}
