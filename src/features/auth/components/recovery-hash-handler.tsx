'use client';

import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';

export const RECOVERY_ACCESS_TOKEN_KEY = 'taskly-recovery-access-token';

export function RecoveryHashHandler() {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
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

    sessionStorage.setItem(RECOVERY_ACCESS_TOKEN_KEY, accessToken);
    window.history.replaceState(null, '', '/reset-password');

    if (pathname !== '/reset-password') {
      router.replace('/reset-password');
    }
  }, [pathname, router]);

  return null;
}