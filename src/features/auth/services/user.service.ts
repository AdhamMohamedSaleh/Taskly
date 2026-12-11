export type CurrentUser = {
  name: string;
  jobTitle: string | null;
  email: string;
};

export async function getCurrentUser(): Promise<CurrentUser> {
  let response: Response;

  try {
    response = await fetch('/api/auth/user', {
      credentials: 'include',
      cache: 'no-store',
    });
  } catch {
    throw new Error(
      'Unable to reach the server. Please check your connection and try again.',
    );
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const message =
      data &&
      typeof data === 'object' &&
      typeof (data as { message?: unknown }).message === 'string'
        ? (data as { message: string }).message
        : 'Unable to load user information.';
    throw new Error(message);
  }

  const user = data as CurrentUser;

  return {
    name: user.name ?? '',
    jobTitle: user.jobTitle ?? null,
    email: user.email ?? '',
  };
}
