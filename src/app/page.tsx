import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';
import {
  ACCESS_COOKIE,
  REFRESH_COOKIE,
} from '@/features/auth/lib/auth-cookie-shared';

export default async function Home() {
  const store = await cookies();
  const hasSession =
    Boolean(store.get(ACCESS_COOKIE)?.value) ||
    Boolean(store.get(REFRESH_COOKIE)?.value);

  redirect(hasSession ? '/project' : '/login');
}
