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

  try {
    const { url, anonKey } = getSupabaseConfig();
    const response = await fetch(
      `${url}/rest/v1/projects?id=eq.${encodeURIComponent(projectId)}&select=id,name`,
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
