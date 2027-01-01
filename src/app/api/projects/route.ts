import { projectsQuerySchema } from '@/features/projects/validations/project.schema';
import { parseContentRangeTotal } from '@/features/projects/utils/pagination';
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
import { createProjectSchema } from '@/features/projects/validations/create-project.schema';

export async function GET(request: Request) {
  const accessToken = await resolveAccessToken();

  if (!accessToken) {
    return NextResponse.json(
      { message: 'You are not logged in.' },
      { status: 401 },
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

  try {
    const { url, anonKey } = getSupabaseConfig();
    const query = new URLSearchParams({
      limit: String(limit),
      offset: String(offset),
    });

    let response: Response;
    try {
      response = await fetch(`${url}/rest/v1/rpc/get_projects?${query}`, {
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
        projects: [],
        totalCount: contentRangeTotal ?? 0,
      });
    }

    const data = await parseJsonSafe(response);

    if (!response.ok) {
      return NextResponse.json(
        { message: getApiErrorMessage(data, 'Failed to load projects') },
        { status: response.status },
      );
    }

    if (!Array.isArray(data)) {
      return NextResponse.json(
        { message: 'Failed to load projects' },
        { status: 502 },
      );
    }

    return NextResponse.json({
      projects: data,
      totalCount: contentRangeTotal ?? offset + data.length,
    });
  } catch {
    return NextResponse.json(
      { message: 'Failed to load projects' },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  const accessToken = await resolveAccessToken();

  if (!accessToken) {
    return NextResponse.json(
      { message: 'You are not logged in.' },
      { status: 401 },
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
  const payload: { name: string; description?: string } = {
    name: title,
  };
  const trimmedDescription = description?.trim();
  if (trimmedDescription) {
    payload.description = trimmedDescription;
  }

  try {
    const { url, anonKey } = getSupabaseConfig();

    let response: Response;
    try {
      response = await fetch(`${url}/rest/v1/projects`, {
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
            'Failed To Add New Project, Try Again Later',
          ),
        },
        { status: response.status },
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { message: 'Failed To Add New Project, Try Again Later' },
      { status: 500 },
    );
  }
}
