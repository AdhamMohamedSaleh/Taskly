import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import {
  getSupabaseConfig,
  supabaseAuthHeaders,
} from '@/features/auth/lib/supabase-env';
import {
  clearAuthCookies,
  readAuthCookies,
} from '@/features/auth/lib/auth-cookies';
import {
  parseJsonSafe,
  getApiErrorMessage,
} from '@/features/auth/lib/api-error';

export async function POST() {
  const store = await cookies();
  const { accessToken } = readAuthCookies(store);

  if (!accessToken) {
    await clearAuthCookies();
    return NextResponse.json(
      { message: 'Your session has expired. Please log in again.' },
      { status: 401 },
    );
  }

  try {
    const { url, anonKey } = getSupabaseConfig();

    let response: Response;

    try {
      response = await fetch(`${url}/auth/v1/logout`, {
        method: 'POST',
        headers: supabaseAuthHeaders(anonKey, accessToken),
      });
    } catch {
      return NextResponse.json(
        { message: 'Logout failed, please try again.' },
        { status: 503 },
      );
    }

    if (!response.ok) {
      const data = await parseJsonSafe(response);
      return NextResponse.json(
        {
          message: getApiErrorMessage(
            data,
            'Logout failed, please try again.',
          ),
        },
        { status: response.status },
      );
    }

    await clearAuthCookies();
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { message: 'Something went wrong while logging out. Please try again.' },
      { status: 500 },
    );
  }
}