import type { CreateProjectValues } from '../validations/create-project.schema';
import {
  parseJsonSafe,
  getApiErrorMessage,
} from '@/features/auth/lib/api-error';

export async function updateProject(
  projectId: string,
  values: CreateProjectValues,
) {
  let response: Response;

  try {
    response = await fetch(`/api/projects/${projectId}`, {
      method: 'PATCH',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: values.title.trim(),
        description: values.description?.trim() ?? '',
      }),
    });
  } catch {
    throw new Error(
      'Unable to reach the server. Please check your connection and try again.',
    );
  }

  const data = await parseJsonSafe(response);

  if (!response.ok) {
    throw new Error(getApiErrorMessage(data, 'Please try again later.'));
  }
}
