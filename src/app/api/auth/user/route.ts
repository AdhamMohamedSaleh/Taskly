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
import { getSupabaseConfig, supabaseAuthHeaders } from '@/features/auth/lib/supabase-env';
import { parseJsonSafe, getApiErrorMessage } from '@/features/auth/lib/api-error';

type UserResponse = {
  id: string;
  email: string;
  user_metadata?: {
    name?: string;
    job_title?: string;
  };
};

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
  try {
    const accessToken = await resolveAccessToken();

    if (!accessToken) {
      return NextResponse.json(
        { message: 'You are not logged in.' },
        { status: 401 },
      );
    }

    const { url, anonKey } = getSupabaseConfig();

    let response: Response;

    try {
      response = await fetch(`${url}/auth/v1/user`, {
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
      if (response.status === 401 || response.status === 403) {
        await clearAuthCookies();
      }

      return NextResponse.json(
        {
          message: getApiErrorMessage(
            data,
            'Unable to load user information.',
          ),
        },
        { status: response.status },
      );
    }

    const user = data as UserResponse | null;

    if (!user || typeof user !== 'object') {
      return NextResponse.json(
        { message: 'Unexpected user response from server.' },
        { status: 502 },
      );
    }

    return NextResponse.json({
      name: user.user_metadata?.name ?? '',
      jobTitle: user.user_metadata?.job_title ?? null,
      email: user.email ?? '',
    });
  } catch (error) {
    return NextResponse.json(
      {
        message:
          error instanceof Error
            ? error.message
            : 'Unable to load user information.',
      },
      { status: 500 },
    );
  }
}
