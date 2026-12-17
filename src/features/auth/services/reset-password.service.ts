import { parseJsonSafe, getApiErrorMessage } from '../lib/api-error';

export async function updatePasswordFromRecovery(
  password: string,
  accessToken: string,
) {
  let response: Response;

  try {
    response = await fetch('/api/auth/reset-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password, accessToken }),
    });
  } catch {
    throw new Error(
      'Unable to reach the server. Please check your connection and try again.',
    );
  }

  const data = await parseJsonSafe(response);

  if (!response.ok) {
    throw new Error(
      getApiErrorMessage(
        data,
        'Unable to update password. Please try again.',
      ),
    );
  }
}