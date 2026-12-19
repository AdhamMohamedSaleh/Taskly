import {
  parseJsonSafe,
  getApiErrorMessage,
} from '@/features/auth/lib/api-error';

export type ProjectSummary = {
  id: string;
  name: string;
  description: string | null;
};

export async function getProjectById(
  projectId: string,
): Promise<ProjectSummary> {
  let response: Response;

  try {
    response = await fetch(`/api/projects/${projectId}`, {
      method: 'GET',
      credentials: 'include',
    });
  } catch {
    throw new Error('Unable to reach the server.');
  }

  const data = await parseJsonSafe(response);

  if (!response.ok) {
    throw new Error(
      getApiErrorMessage(data, 'Unable to load project. Please try again.'),
    );
  }

  return data as ProjectSummary;
}
