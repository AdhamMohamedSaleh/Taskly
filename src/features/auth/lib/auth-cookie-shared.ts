import type { NextResponse } from 'next/server';
import type { AuthTokenResponse } from './token-response';

export const ACCESS_COOKIE = 'taskly-access-token';
export const REFRESH_COOKIE = 'taskly-refresh-token';
export const REMEMBER_COOKIE = 'taskly-remember';
export const EXPIRES_COOKIE = 'taskly-expires-at';

const THIRTY_DAYS_S = 60 * 60 * 24 * 30;

export function baseCookieOptions(rememberMe: boolean, maxAge?: number) {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax' as const,
    path: '/',
    ...(rememberMe && maxAge !== undefined ? { maxAge } : {}),
  };
}

export function applyAuthCookiesToResponse(
  response: NextResponse,
  tokens: AuthTokenResponse,
  rememberMe: boolean,
) {
  const accessMaxAge = tokens.expires_in ?? 60 * 60;
  const refreshMaxAge = rememberMe ? THIRTY_DAYS_S : undefined;

  response.cookies.set(
    ACCESS_COOKIE,
    tokens.access_token,
    baseCookieOptions(rememberMe, rememberMe ? accessMaxAge : undefined),
  );
  response.cookies.set(
    REFRESH_COOKIE,
    tokens.refresh_token,
    baseCookieOptions(rememberMe, refreshMaxAge),
  );
  response.cookies.set(
    EXPIRES_COOKIE,
    String(tokens.expires_at),
    baseCookieOptions(rememberMe, rememberMe ? accessMaxAge : undefined),
  );
  response.cookies.set(
    REMEMBER_COOKIE,
    rememberMe ? '1' : '0',
    baseCookieOptions(rememberMe, refreshMaxAge),
  );
}

export function clearAuthCookiesOnResponse(response: NextResponse) {
  response.cookies.delete(ACCESS_COOKIE);
  response.cookies.delete(REFRESH_COOKIE);
  response.cookies.delete(REMEMBER_COOKIE);
  response.cookies.delete(EXPIRES_COOKIE);
}
