import {
  parseJsonSafe,
  getApiErrorMessage,
} from '@/features/auth/lib/api-error';
import type { Project } from '@/features/projects/types/project';

export async function getProjects(): Promise<Project[]> {
  let response: Response;

  try {
    response = await fetch('/api/projects', {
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
    throw new Error(
      getApiErrorMessage(data, 'Unable to load projects. Please try again.'),
    );
  }

  if (!Array.isArray(data)) {
    throw new Error('Unable to load projects. Please try again.');
  }

  return data as Project[];
}
