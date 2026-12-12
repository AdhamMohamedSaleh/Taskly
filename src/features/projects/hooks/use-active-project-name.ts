'use client';

import { useEffect, useState } from 'react';
import { getProjectById } from '@/features/projects/services/get-project-by-id.service';

export function useActiveProjectName(projectId: string | null) {
  const [project, setProject] = useState<{
    id: string;
    name: string;
  } | null>(null);

  useEffect(() => {
    if (!projectId) {
      return;
    }

    let cancelled = false;

    void getProjectById(projectId)
      .then((data) => {
        if (!cancelled) {
          setProject({ id: projectId, name: data.name });
        }
      })
      .catch(() => {
        if (!cancelled) {
          setProject(null);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [projectId]);

  if (!projectId || project?.id !== projectId) {
    return null;
  }

  return project.name;
}
