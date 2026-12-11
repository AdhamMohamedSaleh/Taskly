import { NextResponse } from 'next/server';
import { clearAuthCookies } from '@/features/auth/lib/auth-cookies';

export async function POST() {
  await clearAuthCookies();
  return NextResponse.json({ ok: true });
}
