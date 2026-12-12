import type { SignUpValues } from '../validations/sign-up.schema';
import { getSupabaseConfig, supabaseAuthHeaders } from '../lib/supabase-env';
import { parseJsonSafe, getApiErrorMessage } from '../lib/api-error';

type SignUpPayload = {
  email: string;
  password: string;
  data: {
    name: string;
    job_title?: string;
  };
};

export async function signUp(values: SignUpValues) {
  const { url, anonKey } = getSupabaseConfig();
  const jobTitle = values.jobTitle?.trim();

  const body: SignUpPayload = {
    email: values.email.trim(),
    password: values.password,
    data: {
      name: values.name.trim(),
      ...(jobTitle ? { job_title: jobTitle } : {}),
    },
  };

  let response: Response;

  try {
    response = await fetch(`${url}/auth/v1/signup`, {
      method: 'POST',
      headers: supabaseAuthHeaders(anonKey),
      body: JSON.stringify(body),
    });
  } catch {
    throw new Error(
      'Unable to reach the server. Please check your connection and try again.',
    );
  }

  const data = await parseJsonSafe(response);

  if (!response.ok) {
    throw new Error(
      getApiErrorMessage(data, 'Registration failed. Please try again.'),
    );
  }

  return data;
}
