import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import {
  readAuthCookies,
  setAuthCookies,
  clearAuthCookies,
} from '@/features/auth/lib/auth-cookies';
import {
  accessTokenStillValid,
  refreshAuthTokens,
} from '@/features/auth/lib/refresh-tokens';

export async function GET() {
  const store = await cookies();
  const { accessToken, refreshToken, rememberMe, expiresAt } =
    readAuthCookies(store);

  if (accessToken && accessTokenStillValid(expiresAt)) {
    return NextResponse.json({ authenticated: true });
  }

  if (!refreshToken) {
    await clearAuthCookies();
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }

  try {
    const tokens = await refreshAuthTokens(refreshToken);

    if (!tokens) {
      if (!accessToken) {
        return NextResponse.json({ authenticated: false }, { status: 401 });
      }

      // Network blip with an existing access token — allow through.
      return NextResponse.json({ authenticated: true });
    }

    await setAuthCookies(tokens, rememberMe);
    return NextResponse.json({ authenticated: true });
  } catch {
    await clearAuthCookies();
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }
}
