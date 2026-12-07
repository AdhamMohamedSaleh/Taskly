import type { LoginValues } from '../validations/login.schema';
import { parseJsonSafe, getApiErrorMessage } from '../lib/api-error';

export async function login(values: LoginValues) {
  let response: Response;

  try {
    response = await fetch('/api/auth/login', {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: values.email.trim(),
        password: values.password,
        rememberMe: values.rememberMe ?? false,
      }),
    });
  } catch {
    throw new Error(
      'Unable to reach the server. Please check your connection and try again.',
    );
  }

  const data = await parseJsonSafe(response);

  if (!response.ok) {
    throw new Error(
      getApiErrorMessage(data, 'Invalid email or password.'),
    );
  }
}
