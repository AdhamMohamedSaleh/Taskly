import {
    parseJsonSafe,
    getApiErrorMessage,
  } from '@/features/auth/lib/api-error';
  import type { Epic } from '@/features/epics/types/epic';
  import { epicsSchema } from '@/features/epics/validations/epic.schema';
  
  export async function getProjectEpics(projectId: string): Promise<Epic[]> {
    let response: Response;
  
    try {
      response = await fetch(`/api/projects/${projectId}/epics`, {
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
  
    const parsed = epicsSchema.safeParse(data);
    if (!parsed.success) {
      throw new Error('Unable to load project epics. Please try again.');
    }
  
    return parsed.data;
  }