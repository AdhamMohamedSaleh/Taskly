import type { LoginResponse } from './login.service';

const SESSION_KEY = 'taskly-session';
const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;

type StoredSession = {
  accessToken: string;
  refreshToken: string;
  expiresAt: number;
  rememberUntil: number | null;
};

function storageFor(rememberMe: boolean) {
  return rememberMe ? localStorage : sessionStorage;
}

function readStored(): { session: StoredSession; rememberMe: boolean } | null {
  const fromLocal = localStorage.getItem(SESSION_KEY);

  if (fromLocal) {
    return {
      session: JSON.parse(fromLocal) as StoredSession,
      rememberMe: true,
    };
  }

  const fromSession = sessionStorage.getItem(SESSION_KEY);

  if (fromSession) {
    return {
      session: JSON.parse(fromSession) as StoredSession,
      rememberMe: false,
    };
  }

  return null;
}

export function clearSession() {
  localStorage.removeItem(SESSION_KEY);
  sessionStorage.removeItem(SESSION_KEY);
}

export function saveSession(tokens: LoginResponse, rememberMe: boolean) {
  clearSession();

  const session: StoredSession = {
    accessToken: tokens.access_token,
    refreshToken: tokens.refresh_token,
    expiresAt: tokens.expires_at,
    rememberUntil: rememberMe ? Date.now() + THIRTY_DAYS_MS : null,
  };

  storageFor(rememberMe).setItem(SESSION_KEY, JSON.stringify(session));
}

async function refreshSession(session: StoredSession, rememberMe: boolean) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    clearSession();
    return null;
  }

  const response = await fetch(
    `${url}/auth/v1/token?grant_type=refresh_token`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: anonKey,
        Authorization: `Bearer ${anonKey}`,
      },
      body: JSON.stringify({ refresh_token: session.refreshToken }),
    },
  );

  if (!response.ok) {
    clearSession();
    return null;
  }

  const data = (await response.json()) as LoginResponse;
  const next: StoredSession = {
    accessToken: data.access_token,
    refreshToken: data.refresh_token,
    expiresAt: data.expires_at,
    rememberUntil: session.rememberUntil,
  };

  storageFor(rememberMe).setItem(SESSION_KEY, JSON.stringify(next));
  return next;
}

export async function getSession() {
  const stored = readStored();

  if (!stored) {
    return null;
  }

  const { session, rememberMe } = stored;

  if (session.rememberUntil !== null && Date.now() > session.rememberUntil) {
    clearSession();
    return null;
  }

  const stillValid = session.expiresAt * 1000 > Date.now() + 60_000;

  if (stillValid) {
    return session;
  }

  return refreshSession(session, rememberMe);
}
