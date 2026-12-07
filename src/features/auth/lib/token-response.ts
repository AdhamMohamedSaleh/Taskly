export type AuthTokenResponse = {
  access_token: string;
  refresh_token: string;
  expires_at: number;
  expires_in?: number;
  token_type?: string;
};

export function isAuthTokenResponse(data: unknown): data is AuthTokenResponse {
  if (!data || typeof data !== 'object') {
    return false;
  }

  const record = data as Record<string, unknown>;

  return (
    typeof record.access_token === 'string' &&
    record.access_token.length > 0 &&
    typeof record.refresh_token === 'string' &&
    record.refresh_token.length > 0 &&
    typeof record.expires_at === 'number' &&
    Number.isFinite(record.expires_at)
  );
}
