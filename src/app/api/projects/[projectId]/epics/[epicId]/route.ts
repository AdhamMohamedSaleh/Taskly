import { NextResponse } from 'next/server';
import { resolveAccessToken } from '@/features/auth/lib/resolve-access-token';
import {
  getSupabaseConfig,
  supabaseAuthHeaders,
} from '@/features/auth/lib/supabase-env';
import {
  parseJsonSafe,
  getApiErrorMessage,
} from '@/features/auth/lib/api-error';
import { projectIdSchema } from '@/features/projects/validations/project.schema';
import { epicIdSchema } from '@/features/epics/validations/epic.schema';

type RouteContext = {
  params: Promise<{ projectId: string; epicId: string }>;
};

export async function GET(_request: Request, context: RouteContext) {
  const accessToken = await resolveAccessToken();
  if (!accessToken) {
    return NextResponse.json(
      { message: 'You are not logged in.' },
      { status: 401 },
    );
  }

  const { projectId, epicId } = await context.params;
  if (
    !projectIdSchema.safeParse(projectId).success ||
    !epicIdSchema.safeParse(epicId).success
  ) {
    return NextResponse.json({ message: 'Invalid epic ID.' }, { status: 400 });
  }

  try {
    const { url, anonKey } = getSupabaseConfig();
    const query = new URLSearchParams({
      project_id: `eq.${projectId}`,
      id: `eq.${epicId}`,
    });

    let response: Response;
    try {
      response = await fetch(`${url}/rest/v1/project_epics?${query}`, {
        method: 'GET',
        headers: supabaseAuthHeaders(anonKey, accessToken),
      });
    } catch {
      return NextResponse.json(
        {
          message:
            'Unable to reach the server. Please check your connection and try again.',
        },
        { status: 503 },
      );
    }

    const data = await parseJsonSafe(response);

    if (!response.ok) {
      return NextResponse.json(
        {
          message: getApiErrorMessage(
            data,
            'Unable to load epic details. Please try again.',
          ),
        },
        { status: response.status },
      );
    }

    if (!Array.isArray(data) || data.length === 0) {
      return NextResponse.json(
        { message: 'Epic not found.' },
        { status: 404 },
      );
    }

    return NextResponse.json(data[0]);
  } catch {
    return NextResponse.json(
      { message: 'Unable to load epic details. Please try again.' },
      { status: 500 },
    );
  }
}