import { NextResponse } from 'next/server';
import { z } from 'zod';
import { setRecoveryCookieOnResponse } from '@/features/auth/lib/auth-cookie-shared';

const bodySchema = z.object({
  accessToken: z.string().min(1),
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
      { message: 'Recovery session is missing or expired.' },
      { status: 400 },
    );
  }

  const response = NextResponse.json({ ok: true });
  setRecoveryCookieOnResponse(response, parsed.data.accessToken);
  return response;
}
