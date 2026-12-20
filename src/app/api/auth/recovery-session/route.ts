import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { z } from 'zod';
import {
  getSupabaseConfig,
  supabaseAuthHeaders,
} from '@/features/auth/lib/supabase-env';
import {
  RECOVERY_COOKIE,
  clearRecoveryCookieOnResponse,
  setRecoveryCookieOnResponse,
} from '@/features/auth/lib/auth-cookie-shared';

const INVALID_LINK_MESSAGE =
  'This reset link is invalid or has expired. Request a new one.';

const bodySchema = z.object({
  accessToken: z.string().min(1),
});

async function verifyRecoveryToken(
  accessToken: string,
): Promise<'valid' | 'invalid' | 'unreachable'> {
  try {
    const { url, anonKey } = getSupabaseConfig();
    const response = await fetch(`${url}/auth/v1/user`, {
      method: 'GET',
      headers: supabaseAuthHeaders(anonKey, accessToken),
    });
    return response.ok ? 'valid' : 'invalid';
  } catch {
    return 'unreachable';
  }
}

function unreachableResponse() {
  return NextResponse.json(
    {
      message:
        'Unable to reach the server. Please check your connection and try again.',
    },
    { status: 503 },
  );
}

function invalidLinkResponse() {
  const response = NextResponse.json(
    { message: INVALID_LINK_MESSAGE },
    { status: 401 },
  );
  clearRecoveryCookieOnResponse(response);
  return response;
}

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

  const parsed = bodySchema.safeParse(body);
  if (!parsed.success) {
    return invalidLinkResponse();
  }

  const result = await verifyRecoveryToken(parsed.data.accessToken);
  if (result === 'unreachable') {
    return unreachableResponse();
  }
  if (result === 'invalid') {
    return invalidLinkResponse();
  }

  const response = NextResponse.json({ ok: true });
  setRecoveryCookieOnResponse(response, parsed.data.accessToken);
  return response;
}

export async function GET() {
  const store = await cookies();
  const accessToken = store.get(RECOVERY_COOKIE)?.value;
  if (!accessToken) {
    return invalidLinkResponse();
  }

  const result = await verifyRecoveryToken(accessToken);
  if (result === 'unreachable') {
    return unreachableResponse();
  }
  if (result === 'invalid') {
    return invalidLinkResponse();
  }

  return NextResponse.json({ ok: true });
}
