export async function clearSession() {
  let response: Response;

  try {
    response = await fetch('/api/auth/logout', {
      method: 'POST',
      credentials: 'include',
    });
  } catch {
    throw new Error(
      'Unable to reach the server. Please check your connection and try again.',
    );
  }

  if (!response.ok) {
    let message = 'Logout failed, please try again.';

    try {
      const data = (await response.json()) as { message?: string };
      if (typeof data.message === 'string' && data.message.trim()) {
        message = data.message;
      }
    } catch {}

    throw new Error(message);
  }
}
