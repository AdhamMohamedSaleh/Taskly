import { cookies } from 'next/headers';
import type { AuthTokenResponse } from './token-response';
import {
  ACCESS_COOKIE,
  REFRESH_COOKIE,
  REMEMBER_COOKIE,
  EXPIRES_COOKIE,
  baseCookieOptions,
} from './auth-cookie-shared';

export {
  ACCESS_COOKIE,
  REFRESH_COOKIE,
  REMEMBER_COOKIE,
  EXPIRES_COOKIE,
  applyAuthCookiesToResponse,
  clearAuthCookiesOnResponse,
} from './auth-cookie-shared';

type CookieStore = Awaited<ReturnType<typeof cookies>>;

export function readAuthCookies(store: CookieStore) {
  return {
    accessToken: store.get(ACCESS_COOKIE)?.value ?? null,
    refreshToken: store.get(REFRESH_COOKIE)?.value ?? null,
    rememberMe: store.get(REMEMBER_COOKIE)?.value === '1',
    expiresAt: Number(store.get(EXPIRES_COOKIE)?.value ?? NaN),
  };
}

export async function setAuthCookies(
  tokens: AuthTokenResponse,
  rememberMe: boolean,
) {
  const store = await cookies();
  const accessMaxAge = tokens.expires_in ?? 60 * 60;
  const refreshMaxAge = rememberMe ? 60 * 60 * 24 * 30 : undefined;

  store.set(
    ACCESS_COOKIE,
    tokens.access_token,
    baseCookieOptions(rememberMe, rememberMe ? accessMaxAge : undefined),
  );
  store.set(
    REFRESH_COOKIE,
    tokens.refresh_token,
    baseCookieOptions(rememberMe, refreshMaxAge),
  );
  store.set(
    EXPIRES_COOKIE,
    String(tokens.expires_at),
    baseCookieOptions(rememberMe, rememberMe ? accessMaxAge : undefined),
  );
  store.set(
    REMEMBER_COOKIE,
    rememberMe ? '1' : '0',
    baseCookieOptions(rememberMe, refreshMaxAge),
  );
}

export async function clearAuthCookies() {
  const store = await cookies();
  store.delete(ACCESS_COOKIE);
  store.delete(REFRESH_COOKIE);
  store.delete(REMEMBER_COOKIE);
  store.delete(EXPIRES_COOKIE);
}
