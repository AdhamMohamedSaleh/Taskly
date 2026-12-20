import { projectIdSchema } from '@/features/projects/validations/project.schema';
import { NextResponse } from 'next/server';
import { resolveAccessToken } from '@/features/auth/lib/resolve-access-token';
import { createProjectSchema } from '@/features/projects/validations/create-project.schema';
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
    const response = await fetch(
      `${url}/rest/v1/projects?id=eq.${encodeURIComponent(projectId)}&select=id,name,description`,
      {
        method: 'GET',
        headers: supabaseAuthHeaders(anonKey, accessToken),
      },
    );

    const data = await parseJsonSafe(response);

    if (!response.ok) {
      return NextResponse.json(
        {
          message: getApiErrorMessage(
            data,
            'Unable to load project. Please try again.',
          ),
        },
        { status: response.status },
      );
    }

    const project = Array.isArray(data) ? data[0] : null;
    if (!project) {
      return NextResponse.json(
        { message: 'Project not found.' },
        { status: 404 },
      );
    }

    return NextResponse.json(project);
  } catch {
    return NextResponse.json(
      { message: 'Unable to load project. Please try again.' },
      { status: 500 },
    );
  }
}

export async function PATCH(request: Request, context: RouteContext) {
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

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { message: 'Invalid request body.' },
      { status: 400 },
    );
  }

  const parsed = createProjectSchema.safeParse(body);
  if (!parsed.success) {
    const message =
      parsed.error.issues[0]?.message ?? 'Invalid project details.';
    return NextResponse.json({ message }, { status: 400 });
  }

  const { title, description } = parsed.data;

  try {
    const { url, anonKey } = getSupabaseConfig();

    let response: Response;
    try {
      response = await fetch(
        `${url}/rest/v1/projects?id=eq.${encodeURIComponent(projectId)}`,
        {
          method: 'PATCH',
          headers: {
            ...supabaseAuthHeaders(anonKey, accessToken),
            Prefer: 'return=representation',
          },
          body: JSON.stringify({
            name: title,
            description: description?.trim() ?? '',
          }),
        },
      );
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
        { message: getApiErrorMessage(data, 'Please try again later.') },
        { status: response.status },
      );
    }

    if (Array.isArray(data) && data.length === 0) {
      return NextResponse.json(
        { message: 'Project not found.' },
        { status: 404 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { message: 'Please try again later.' },
      { status: 500 },
    );
  }
}
