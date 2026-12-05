import { getSession } from './session.service';

export type UserResponse = {
  id: string;
  email: string;
  user_metadata: {
    name?: string;
    job_title?: string;
  };
};

export type CurrentUser = {
  name: string;
  jobTitle: string | null;
  email: string;
};

export async function getCurrentUser(): Promise<CurrentUser> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    throw new Error('Missing Supabase environment variables');
  }

  const session = await getSession();

  if (!session) {
    throw new Error('You are not logged in.');
  }

  let response: Response;

  try {
    response = await fetch(`${url}/auth/v1/user`, {
      headers: {
        'Content-Type': 'application/json',
        apikey: anonKey,
        Authorization: `Bearer ${session.accessToken}`,
      },
    });
  } catch {
    throw new Error(
      'Unable to reach the server. Please check your connection and try again.',
    );
  }

  if (!response.ok) {
    throw new Error('Unable to load user information.');
  }

  const data = (await response.json()) as UserResponse;

  return {
    name: data.user_metadata?.name ?? '',
    jobTitle: data.user_metadata?.job_title ?? null,
    email: data.email,
  };
}
