'use client';

import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getProjectMembers } from '@/features/members/services/get-project-members.service';
import type { ProjectMember } from '@/features/members/types/member';

type State =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'success'; members: ProjectMember[] };

export function useProjectMembers(projectId: string) {
  const router = useRouter();
  const [state, setState] = useState<State>({ status: 'loading' });
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let cancelled = false;

    getProjectMembers(projectId)
      .then((members) => {
        if (!cancelled) setState({ status: 'success', members });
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
