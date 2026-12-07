export type ClientSession = {
  authenticated: true;
};

export async function getSession(): Promise<ClientSession | null> {
  try {
    const response = await fetch('/api/auth/session', {
      credentials: 'include',
      cache: 'no-store',
    });

    if (!response.ok) {
      return null;
    }

    const data = (await response.json()) as { authenticated?: boolean };

    return data.authenticated ? { authenticated: true } : null;
  } catch {
    return null;
  }
}

export async function clearSession() {
  try {
    await fetch('/api/auth/logout', {
      method: 'POST',
      credentials: 'include',
    });
  } catch {
    // Best-effort logout; middleware will block if cookies remain.
  }
}
