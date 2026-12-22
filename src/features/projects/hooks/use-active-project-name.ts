'use client';

import { useAppSelector } from '@/shared/store/hooks';

export function useActiveProjectName(projectId: string | null) {
  return useAppSelector((state) =>
    projectId && state.activeProject.id === projectId
      ? state.activeProject.name
      : null,
  );
}
