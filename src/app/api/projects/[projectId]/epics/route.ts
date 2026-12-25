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
import { createEpicRequestSchema } from '@/features/epics/validations/create-epic.schema';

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
        response = await fetch(`${url}/rest/v1/epics?project_id=eq.${projectId}`, {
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
              'Unable to load project epics. Please try again.',
            ),
          },
          { status: response.status },
        );
      }
  
      return NextResponse.json(data);
    } catch {
      return NextResponse.json(
        { message: 'Unable to load project epics. Please try again.' },
        { status: 500 },
      );
    }
  }
  
export async function POST(request: Request, context: RouteContext) {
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

  const parsed = createEpicRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { message: parsed.error.issues[0]?.message ?? 'Invalid epic details.' },
      { status: 400 },
    );
  }

  const { title, description, assigneeId, deadline } = parsed.data;
  const payload: Record<string, string> = {
    title,
    project_id: projectId,
  };
  if (description) {
    payload.description = description;
  }
  if (assigneeId) {
    payload.assignee_id = assigneeId;
  }
  if (deadline) {
    payload.deadline = deadline;
  }

  try {
    const { url, anonKey } = getSupabaseConfig();

    let response: Response;
    try {
      response = await fetch(`${url}/rest/v1/epics`, {
        method: 'POST',
        headers: {
          ...supabaseAuthHeaders(anonKey, accessToken),
          Prefer: 'return=minimal',
        },
        body: JSON.stringify(payload),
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

    if (!response.ok) {
      const data = await parseJsonSafe(response);
      return NextResponse.json(
        {
          message: getApiErrorMessage(
            data,
            'Failed to create epic. Please try again.',
          ),
        },
        { status: response.status },
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { message: 'Failed to create epic. Please try again.' },
      { status: 500 },
    );
  }
}