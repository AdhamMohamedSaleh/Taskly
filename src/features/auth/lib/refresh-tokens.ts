import { getSupabaseConfig, supabaseAuthHeaders } from './supabase-env';
import { parseJsonSafe, getApiErrorMessage } from './api-error';
import {
  isAuthTokenResponse,
  type AuthTokenResponse,
} from './token-response';

let inFlightRefresh: Promise<AuthTokenResponse | null> | null = null;

async function refreshWithToken(
  refreshToken: string,
): Promise<AuthTokenResponse | null> {
  const { url, anonKey } = getSupabaseConfig();

  let response: Response;

  try {
    response = await fetch(`${url}/auth/v1/token?grant_type=refresh_token`, {
      method: 'POST',
      headers: supabaseAuthHeaders(anonKey),
      body: JSON.stringify({ refresh_token: refreshToken }),
    });
  } catch {
    // Temporary network failure — keep existing session cookies.
    return null;
  }

  const data = await parseJsonSafe(response);

  if (!response.ok) {
    if (response.status === 401 || response.status === 403) {
      throw new Error(
        getApiErrorMessage(data, 'Session expired. Please log in again.'),
      );
    }

    // Other errors: treat as temporary, keep cookies.
    return null;
  }

  if (!isAuthTokenResponse(data)) {
    throw new Error('Invalid refresh response.');
  }

  return data;
}

export function refreshAuthTokens(
  refreshToken: string,
): Promise<AuthTokenResponse | null> {
  if (!inFlightRefresh) {
    inFlightRefresh = refreshWithToken(refreshToken).finally(() => {
      inFlightRefresh = null;
    });
  }

  return inFlightRefresh;
}

export function accessTokenStillValid(expiresAt: number) {
  if (!Number.isFinite(expiresAt)) {
    return false;
  }

  return expiresAt * 1000 > Date.now() + 60_000;
}
