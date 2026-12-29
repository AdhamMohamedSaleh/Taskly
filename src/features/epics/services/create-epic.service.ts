import type { CreateEpicValues } from '@/features/epics/validations/create-epic.schema';
import {
  parseJsonSafe,
  getApiErrorMessage,
} from '@/features/auth/lib/api-error';

export async function createEpic(projectId: string, values: CreateEpicValues) {
  let response: Response;

  try {
    response = await fetch(`/api/projects/${projectId}/epics`, {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: values.title.trim(),
        description: values.description?.trim() ?? '',
        assigneeId: values.assigneeId,
        deadline: values.deadline,
        timezoneOffset: new Date().getTimezoneOffset(),
      }),
    });
  } catch {
    throw new Error(
      'Unable to reach the server. Please check your connection and try again.',
    );
  }

  const data = await parseJsonSafe(response);

  if (!response.ok) {
    throw new Error(
      getApiErrorMessage(data, 'Failed to create epic. Please try again.'),
    );
  }
}
