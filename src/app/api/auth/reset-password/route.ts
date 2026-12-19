import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { z } from 'zod';
import {
  getSupabaseConfig,
  supabaseAuthHeaders,
} from '@/features/auth/lib/supabase-env';
import {
  parseJsonSafe,
  getApiErrorMessage,
} from '@/features/auth/lib/api-error';
import { passwordValidationRules } from '@/features/auth/lib/password-rules';
import {
  RECOVERY_COOKIE,
  clearRecoveryCookieOnResponse,
} from '@/features/auth/lib/auth-cookie-shared';

const bodySchema = z.object({
  password: z
    .string()
    .min(1, 'Password is required')
    .superRefine((value, ctx) => {
      for (const rule of passwordValidationRules) {
        if (!rule.test(value)) {
          ctx.addIssue({
            code: 'custom',
            message: rule.label,
          });
        }
      }
    }),
});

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
    return NextResponse.json(
      {
        message:
          parsed.error.issues[0]?.message ?? 'Unable to update password.',
      },
      { status: 400 },
    );
  }

  const store = await cookies();
  const accessToken = store.get(RECOVERY_COOKIE)?.value;
  if (!accessToken) {
    return NextResponse.json(
      {
        message:
          'This reset link is invalid or has expired. Request a new one.',
      },
      { status: 401 },
    );
  }

  try {
    const { url, anonKey } = getSupabaseConfig();

    let response: Response;

    try {
      response = await fetch(`${url}/auth/v1/user`, {
        method: 'PUT',
        headers: supabaseAuthHeaders(anonKey, accessToken),
        body: JSON.stringify({ password: parsed.data.password }),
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
      const failed = NextResponse.json(
        {
          message: getApiErrorMessage(
            data,
            response.status === 401 || response.status === 403
              ? 'This reset link is invalid or has expired. Request a new one.'
              : 'Unable to update password. Please try again.',
          ),
        },
        {
          status:
            response.status === 401 || response.status === 403 ? 401 : 400,
        },
      );
      clearRecoveryCookieOnResponse(failed);
      return failed;
    }

    const success = NextResponse.json({
      ok: true,
      message: 'Password updated successfully.',
    });
    clearRecoveryCookieOnResponse(success);
    return success;
  } catch {
    return NextResponse.json(
      { message: 'Unable to update password. Please try again.' },
      { status: 500 },
    );
  }
}
