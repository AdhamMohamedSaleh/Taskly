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
import { createEpicRequestSchema } from '@/features/epics/validations/create-epic.schema';
import {
  projectIdSchema,
  projectsQuerySchema,
} from '@/features/projects/validations/project.schema';
import { parseContentRangeTotal } from '@/features/projects/utils/pagination';

type RouteContext = {
  params: Promise<{ projectId: string }>;
};

export async function GET(request: Request, context: RouteContext) {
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

  const { searchParams } = new URL(request.url);
  const parsedQuery = projectsQuerySchema.safeParse({
    limit: searchParams.get('limit'),
    offset: searchParams.get('offset'),
  });

  if (!parsedQuery.success) {
    return NextResponse.json(
      { message: 'Invalid pagination parameters.' },
      { status: 400 },
    );
  }

  const { limit, offset } = parsedQuery.data;
  const search = searchParams.get('search') ?? '';

  try {
    const { url, anonKey } = getSupabaseConfig();
    const query = new URLSearchParams({
      project_id: `eq.${projectId}`,
      limit: String(limit),
      offset: String(offset),
      order: 'epic_number.asc',
    });

    if (search) {
      query.set('title', `ilike.%${search}%`);
    }

    let response: Response;
    try {
      response = await fetch(`${url}/rest/v1/project_epics?${query}`, {
        method: 'GET',
        headers: {
          ...supabaseAuthHeaders(anonKey, accessToken),
          Prefer: 'count=exact',
        },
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

    const contentRangeTotal = parseContentRangeTotal(
      response.headers.get('Content-Range'),
    );

    if (response.status === 416) {
      return NextResponse.json({
        epics: [],
        totalCount: contentRangeTotal ?? 0,
      });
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

    if (!Array.isArray(data)) {
      return NextResponse.json(
        { message: 'Unable to load project epics. Please try again.' },
        { status: 502 },
      );
    }

    return NextResponse.json({
      epics: data,
      totalCount: contentRangeTotal ?? offset + data.length,
    });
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
