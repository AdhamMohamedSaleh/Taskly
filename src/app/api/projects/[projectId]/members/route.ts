import { projectIdSchema } from '@/features/projects/validations/project.schema';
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

type RouteContext = {
  params: Promise<{ projectId: string }>;
};

export async function GET(_request: Request, context: RouteContext) {
  const accessToken = await resolveAccessToken();
  if (!accessToken) {
    return NextResponse.json(
      { message: 'You are not logged in.' },
      { status: 401 },
    );
  }

  const { projectId } = await context.params;
  if (!projectIdSchema.safeParse(projectId).success) {
    return NextResponse.json(
      { message: 'Invalid project ID.' },
      { status: 400 },
    );
  }

  try {
    const { url, anonKey } = getSupabaseConfig();

    let response: Response;
    try {
      response = await fetch(`${url}/rest/v1/rpc/get_project_members`, {
        method: 'POST',
        headers: supabaseAuthHeaders(anonKey, accessToken),
        body: JSON.stringify({ p_project_id: projectId }),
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
            'Unable to load project members. Please try again.',
          ),
        },
        { status: response.status },
      );
    }

    return NextResponse.json(data);
  } catch {
    return NextResponse.json(
      { message: 'Unable to load project members. Please try again.' },
      { status: 500 },
    );
  }
}
