import { NextResponse } from 'next/server';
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
  accessToken: z.string().min(1, 'Recovery session is missing or expired.'),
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

  try {
    const { url, anonKey } = getSupabaseConfig();
    const { password, accessToken } = parsed.data;

    let response: Response;

    try {
      response = await fetch(`${url}/auth/v1/user`, {
        method: 'PUT',
        headers: supabaseAuthHeaders(anonKey, accessToken),
        body: JSON.stringify({ password }),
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
      const status =
        response.status === 401 || response.status === 403 ? 401 : response.status;

      return NextResponse.json(
        {
          message: getApiErrorMessage(
            data,
            status === 401
              ? 'This reset link is invalid or has expired. Request a new one.'
              : 'Unable to update password. Please try again.',
          ),
        },
        { status: status === 401 ? 401 : 400 },
      );
    }

    return NextResponse.json({
      ok: true,
      message: 'Password updated successfully.',
    });
  } catch {
    return NextResponse.json(
      { message: 'Unable to update password. Please try again.' },
      { status: 500 },
    );
  }
}