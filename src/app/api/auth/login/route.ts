import { NextResponse } from 'next/server';
import {
  getSupabaseConfig,
  supabaseAuthHeaders,
} from '@/features/auth/lib/supabase-env';
import {
  parseJsonSafe,
  getApiErrorMessage,
} from '@/features/auth/lib/api-error';
import { isAuthTokenResponse } from '@/features/auth/lib/token-response';
import { setAuthCookies } from '@/features/auth/lib/auth-cookies';

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { message: 'Invalid request body.' },
      { status: 400 },
    );
  }

  const record = body as Record<string, unknown>;
  const email = typeof record.email === 'string' ? record.email.trim() : '';
  const password = typeof record.password === 'string' ? record.password : '';
  const rememberMe = Boolean(record.rememberMe);

  if (!email || !password) {
    return NextResponse.json(
      { message: 'Email and password are required.' },
      { status: 400 },
    );
  }

  try {
    const { url, anonKey } = getSupabaseConfig();

    let response: Response;

    try {
      response = await fetch(`${url}/auth/v1/token?grant_type=password`, {
        method: 'POST',
        headers: supabaseAuthHeaders(anonKey),
        body: JSON.stringify({ email, password }),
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
        { message: 'Invalid email or password.' },
        { status: 401 },
      );
    }

    if (!isAuthTokenResponse(data)) {
      return NextResponse.json(
        { message: 'Unexpected login response from server.' },
        { status: 502 },
      );
    }

    await setAuthCookies(data, rememberMe);

    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json(
      {
        message:
          error instanceof Error
            ? error.message
            : getApiErrorMessage(null, 'Login failed.'),
      },
      { status: 500 },
    );
  }
}
