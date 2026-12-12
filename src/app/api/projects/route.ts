import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import {
  readAuthCookies,
  setAuthCookies,
  clearAuthCookies,
} from '@/features/auth/lib/auth-cookies';
import {
  accessTokenStillValid,
  refreshAuthTokens,
} from '@/features/auth/lib/refresh-tokens';
import {
  getSupabaseConfig,
  supabaseAuthHeaders,
} from '@/features/auth/lib/supabase-env';
import {
  parseJsonSafe,
  getApiErrorMessage,
} from '@/features/auth/lib/api-error';
import { createProjectSchema } from '@/features/projects/validations/create-project.schema';

async function resolveAccessToken() {
  const store = await cookies();
  const { accessToken, refreshToken, rememberMe, expiresAt } =
    readAuthCookies(store);

  if (accessToken && accessTokenStillValid(expiresAt)) {
    return accessToken;
  }

  if (!refreshToken) {
    await clearAuthCookies();
    return null;
  }

  try {
    const tokens = await refreshAuthTokens(refreshToken);
    if (!tokens) {
      return accessToken;
    }
    await setAuthCookies(tokens, rememberMe);
    return tokens.access_token;
  } catch {
    await clearAuthCookies();
    return null;
  }
}

export async function GET() {
  const accessToken = await resolveAccessToken();

  if (!accessToken) {
    return NextResponse.json(
      { message: 'You are not logged in.' },
      { status: 401 },
    );
  }

  try {
    const { url, anonKey } = getSupabaseConfig();

    let response: Response;
    try {
      response = await fetch(
        `${url}/rest/v1/projects?select=*&order=created_at.desc`,
        {
          method: 'GET',
          headers: supabaseAuthHeaders(anonKey, accessToken),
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
        {
          message: getApiErrorMessage(
            data,
            'Unable to load projects. Please try again.',
          ),
        },
        { status: response.status },
      );
    }

    return NextResponse.json(data);
  } catch {
    return NextResponse.json(
      { message: 'Unable to load projects. Please try again.' },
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
