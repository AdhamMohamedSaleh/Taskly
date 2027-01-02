import {
  parseJsonSafe,
  getApiErrorMessage,
} from '@/features/auth/lib/api-error';
import type { EpicsPage } from '@/features/epics/types/epic';
import { epicsPageSchema } from '@/features/epics/validations/epic.schema';

type GetProjectEpicsParams = {
  projectId: string;
  limit: number;
  offset: number;
  search: string;
};

export async function getProjectEpics({
  projectId,
  limit,
  offset,
  search,
}: GetProjectEpicsParams): Promise<EpicsPage> {
  const query = new URLSearchParams({
    limit: String(limit),
    offset: String(offset),
  });

  if (search) {
    query.set('search', search);
  }

  let response: Response;

  try {
    response = await fetch(`/api/projects/${projectId}/epics?${query}`, {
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
      getApiErrorMessage(
        data,
        'Unable to load project epics. Please try again.',
      ),
    );
  }

  const parsed = epicsPageSchema.safeParse(data);
  if (!parsed.success) {
    throw new Error('Unable to load project epics. Please try again.');
  }

  return parsed.data;
}
