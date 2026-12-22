import { parseJsonSafe, getApiErrorMessage } from '../lib/api-error';

export async function updatePasswordFromRecovery(password: string) {
  let response: Response;

  try {
    response = await fetch('/api/auth/reset-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    });
  } catch {
    throw new Error(
      'Unable to reach the server. Please check your connection and try again.',
    );
  }

  const data = await parseJsonSafe(response);

  if (!response.ok) {
    throw new Error(
      getApiErrorMessage(data, 'Unable to update password. Please try again.'),
    );
  }
}

export async function initRecoverySession(hash: string): Promise<boolean> {
  const params = new URLSearchParams(hash.replace(/^#/, ''));
  if (params.get('error_code')) {
    return false;
  }

  const accessToken =
    params.get('type') === 'recovery' ? params.get('access_token') : null;

  try {
    const response = accessToken
      ? await fetch('/api/auth/recovery-session', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ accessToken }),
        })
      : await fetch('/api/auth/recovery-session', { method: 'GET' });

    return response.ok;
  } catch {
    return false;
  }
}
