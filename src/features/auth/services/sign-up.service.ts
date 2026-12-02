import type { SignUpValues } from '../validations/sign-up.schema';

type SignUpPayload = {
  email: string;
  password: string;
  data: {
    name: string;
    job_title?: string;
  };
};

export async function signUp(values: SignUpValues) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    throw new Error('Missing Supabase environment variables');
  }

  const body: SignUpPayload = {
    email: values.email,
    password: values.password,
    data: {
      name: values.name,
      ...(values.jobTitle ? { job_title: values.jobTitle } : {}),
    },
  };

  const response = await fetch(`${url}/auth/v1/signup`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: anonKey,
      Authorization: `Bearer ${anonKey}`,
    },
    body: JSON.stringify(body),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.msg ?? data.message ?? 'Registration failed');
  }

  return data;
}
