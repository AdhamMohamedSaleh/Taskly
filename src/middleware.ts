import { NextResponse, type NextRequest } from 'next/server';
import {
  ACCESS_COOKIE,
  REFRESH_COOKIE,
  REMEMBER_COOKIE,
  EXPIRES_COOKIE,
  applyAuthCookiesToResponse,
  clearAuthCookiesOnResponse,
} from '@/features/auth/lib/auth-cookie-shared';
import {
  accessTokenStillValid,
  refreshAuthTokens,
} from '@/features/auth/lib/refresh-tokens';

const GUEST_ONLY_PATHS = ['/login', '/sign-up'];

export async function middleware(request: NextRequest) {
  const accessToken = request.cookies.get(ACCESS_COOKIE)?.value;
  const refreshToken = request.cookies.get(REFRESH_COOKIE)?.value;
  const rememberMe = request.cookies.get(REMEMBER_COOKIE)?.value === '1';
  const expiresAt = Number(request.cookies.get(EXPIRES_COOKIE)?.value ?? NaN);
  const hasValidAccess =
    Boolean(accessToken) && accessTokenStillValid(expiresAt);

  if (GUEST_ONLY_PATHS.includes(request.nextUrl.pathname)) {
    if (hasValidAccess) {
      return NextResponse.redirect(new URL('/project', request.url));
    }
    return NextResponse.next();
  }

  if (hasValidAccess) {
    return NextResponse.next();
  }

  if (!refreshToken) {
    const loginUrl = new URL('/login', request.url);
    const response = NextResponse.redirect(loginUrl);
    clearAuthCookiesOnResponse(response);
    return response;
  }

  try {
    const tokens = await refreshAuthTokens(refreshToken);

    if (!tokens) {
      if (accessToken) {
        return NextResponse.next();
      }

      const loginUrl = new URL('/login', request.url);
      const response = NextResponse.redirect(loginUrl);
      clearAuthCookiesOnResponse(response);
      return response;
    }

    const response = NextResponse.next();
    applyAuthCookiesToResponse(response, tokens, rememberMe);
    return response;
  } catch {
    const loginUrl = new URL('/login', request.url);
    const response = NextResponse.redirect(loginUrl);
    clearAuthCookiesOnResponse(response);
    return response;
  }
}

export const config = {
  matcher: ['/project/:path*', '/statistics/:path*', '/login', '/sign-up'],
};
