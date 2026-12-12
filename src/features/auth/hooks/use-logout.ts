'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';
import { clearSession } from '@/features/auth/services/session.service';

export function useLogout() {
  const router = useRouter();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  async function logout() {
    if (isLoggingOut) {
      return;
    }

    setIsLoggingOut(true);

    try {
      await clearSession();
      router.replace('/login');
      router.refresh();
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : 'Something went wrong while logging out. Please try again.',
      );
    } finally {
      setIsLoggingOut(false);
    }
  }

  return { logout, isLoggingOut };
}
