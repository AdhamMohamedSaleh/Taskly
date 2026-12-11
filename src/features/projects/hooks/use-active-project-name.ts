'use client';

import { useEffect, useState } from 'react';
import { getProjectById } from '@/features/projects/services/get-project-by-id.service';

export function useActiveProjectName(projectId: string | null) {
  const [name, setName] = useState<string | null>(null);

  useEffect(() => {
    if (!projectId) {
      setName(null);
      return;
    }

    let cancelled = false;

    void getProjectById(projectId)
      .then((project) => {
        if (!cancelled) {
          setName(project.name);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setName(null);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [projectId]);

  return name;
}