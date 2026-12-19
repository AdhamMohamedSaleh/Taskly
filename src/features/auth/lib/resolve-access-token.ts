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

export async function resolveAccessToken() {
  const store = await cookies();
  const { accessToken, refreshToken, rememberMe, expiresAt } =
    readAuthCookies(store);

  if (accessToken && accessTokenStillValid(expiresAt)) {
    return accessToken;
  }

  if (!refreshToken) {
    await clearAuthCookies();
    return null;
  }

  try {
    const tokens = await refreshAuthTokens(refreshToken);

    if (!tokens) {
      return accessToken;
    }

    await setAuthCookies(tokens, rememberMe);
    return tokens.access_token;
  } catch {
    await clearAuthCookies();
    return null;
  }
}
