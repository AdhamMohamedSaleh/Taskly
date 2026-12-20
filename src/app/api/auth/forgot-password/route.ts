import { NextResponse } from 'next/server';
import {
  getSupabaseConfig,
  supabaseAuthHeaders,
} from '@/features/auth/lib/supabase-env';
import { forgotPasswordSchema } from '@/features/auth/validations/forgot-password.schema';

const GENERIC_SUCCESS = {
  ok: true,
  message:
    "If an account exists with this email, we've sent a password reset link.",
};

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

  const parsed = forgotPasswordSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        message: parsed.error.issues[0]?.message ?? 'Enter a valid email.',
      },
      { status: 400 },
    );
  }

  try {
    const { url, anonKey } = getSupabaseConfig();
    const origin = new URL(request.url).origin;
    const redirectTo = encodeURIComponent(`${origin}/reset-password`);

    let response: Response;

    try {
      response = await fetch(
        `${url}/auth/v1/recover?redirect_to=${redirectTo}`,
        {
          method: 'POST',
          headers: supabaseAuthHeaders(anonKey),
          body: JSON.stringify({
            email: parsed.data.email,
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

    if (response.status === 429) {
      return NextResponse.json(
        {
          message:
            'Too many reset requests. Please wait a few minutes and try again.',
        },
        { status: 429 },
      );
    }

    if (!response.ok) {
      return NextResponse.json(
        { message: 'Unable to send a reset link. Please try again.' },
        { status: response.status >= 500 ? 502 : 400 },
      );
    }

    return NextResponse.json(GENERIC_SUCCESS);
  } catch {
    return NextResponse.json(
      { message: 'Unable to send a reset link. Please try again.' },
      { status: 500 },
    );
  }
}
