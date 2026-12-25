'use client';

import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getProjectEpics } from '@/features/epics/services/get-project-epics.service';
import type { Epic } from '@/features/epics/types/epic';

type State =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'success'; epics: Epic[] };

export function useProjectEpics(projectId: string) {
  const router = useRouter();
  const [state, setState] = useState<State>({ status: 'loading' });
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let cancelled = false;

    getProjectEpics(projectId)
      .then((epics) => {
        if (!cancelled) setState({ status: 'success', epics });
      })
      .catch((error) => {
        if (cancelled) return;
        if (
          error instanceof Error &&
          'status' in error &&
          (error as Error & { status?: number }).status === 401
        ) {
          router.replace('/login');
          return;
        }
        setState({ status: 'error' });
      });

    return () => {
      cancelled = true;
    };
  }, [projectId, reloadKey, router]);

  const reload = useCallback(() => {
    setState({ status: 'loading' });
    setReloadKey((key) => key + 1);
  }, []);

  return { state, reload };
}
