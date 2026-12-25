import {
  parseJsonSafe,
  getApiErrorMessage,
} from '@/features/auth/lib/api-error';
import type { ProjectsPage } from '@/features/projects/types/project';
import { projectsPageSchema } from '@/features/projects/validations/project.schema';

type GetProjectsParams = {
  limit: number;
  offset: number;
};

export async function getProjects({
  limit,
  offset,
}: GetProjectsParams): Promise<ProjectsPage> {
  const query = new URLSearchParams({
    limit: String(limit),
    offset: String(offset),
  });

  let response: Response;

  try {
    response = await fetch(`/api/projects?${query}`, {
      method: 'GET',
      credentials: 'include',
    });
  } catch {
    throw new Error(
      'Unable to reach the server. Please check your connection and try again.',
    );
  }

  const data = await parseJsonSafe(response);

  if (response.status === 401) {
    throw Object.assign(new Error('Unauthorized'), { status: 401 });
  }

  if (!response.ok) {
    throw new Error(getApiErrorMessage(data, 'Failed to load projects'));
  }

  const parsed = projectsPageSchema.safeParse(data);
  if (!parsed.success) {
    throw new Error('Failed to load projects');
  }

  return parsed.data;
}
